#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (320 unique, 0%-cannibalization SEO articles for MiTermo.top)
 * - 170 Transactional (16 top-ranking, 84 single-product, 32 product-type, 16 brand, 22 vs-comparison)
 * - 150 Informational (Google Trends, physics of vacuum insulation, hygiene, materials, safety, travel)
 * - Exactly 20 requiresImage=true (all Day-1 indexed transactional flagship articles)
 * - 64 Day-1 indexed (20%, exactly 8 per cluster: 5 tx + 3 info)
 * - 256 Vault (80%, 64/month = 20%/month across 120 days in strict Round-Robin)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_PATH = path.join(ROOT, "data", "seo-plan.json");
const LAUNCH_DATE = "2026-12-29";

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// Helper constructors
const tx = (
  cluster,
  subtype,
  slug,
  primaryKeyword,
  title,
  metaDescription,
  amazonBrandsModels,
  secondaryKeywords,
  searchIntentSummary,
  requiresImage = false,
  uniqueVisualBrief = null
) => ({
  type: "transactional",
  transactionalSubtype: subtype,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords,
  searchIntentSummary,
  title,
  metaDescription,
  amazonBrandsModels,
  targetWords: "1200-1800",
  minWords: 1100,
  requiresImage,
  uniqueVisualBrief,
});

const info = (
  cluster,
  slug,
  primaryKeyword,
  title,
  metaDescription,
  amazonBrandsModels,
  secondaryKeywords,
  searchIntentSummary
) => ({
  type: "informational",
  transactionalSubtype: null,
  cluster,
  slug,
  primaryKeyword,
  secondaryKeywords,
  searchIntentSummary,
  title,
  metaDescription,
  amazonBrandsModels,
  targetWords: "900-1300",
  minWords: 850,
  requiresImage: false,
  uniqueVisualBrief: null,
});

const RAW_ITEMS = [
  // =========================================================================
  // CLUSTER 1: botellas-termicas-deportivas (22 TX + 18 INFO = 40)
  // =========================================================================
  tx(
    "botellas-termicas-deportivas",
    "top-ranking",
    "mejores-botellas-termicas-acero-inoxidable",
    "mejores botellas termicas acero inoxidable",
    "Mejores Botellas Térmicas de Acero Inoxidable Calidad-Precio",
    "Comparativa real de las mejores botellas térmicas de acero 18/8 en Amazon: Owala FreeSip, Hydro Flask, YETI Rambler, Iron Flask y Takeya con horas reales de frío.",
    ["Owala FreeSip", "Hydro Flask Wide Mouth", "YETI Rambler Chug", "Iron Flask 3 Tapas", "Takeya Actives"],
    ["botella termica 24 horas frio", "botella acero inoxidable 18/8", "mejor termo agua fria", "botella reutilizable antifugas"],
    "Ranking comercial pilar de las mejores botellas térmicas reutilizables de acero inoxidable.",
    true,
    "Editorial composition of three matte powder-coated stainless steel insulated water bottles in cobalt, sage green, and cream arranged on a sunlit light oak desk beside fresh ice cubes in a glass"
  ),
  tx(
    "botellas-termicas-deportivas",
    "top-ranking",
    "mejores-botellas-termicas-deportivas-gimnasio-ciclismo",
    "mejores botellas termicas deportivas gimnasio ciclismo",
    "Mejores Botellas Térmicas Deportivas para Gimnasio y Ciclismo",
    "Análisis de las mejores botellas térmicas deportivas antifugas y bidones de acero para bici: CamelBak Podium Steel, Stanley IceFlow, Owala FreeSip y Takeya.",
    ["CamelBak Podium Steel", "Stanley IceFlow Flip Straw", "Owala FreeSip", "Takeya Actives", "CamelBak Chute Mag"],
    ["botella termica gimnasio", "bidon termico ciclismo 74mm", "botella deportiva apertura una mano", "botella agua fria entrenar"],
    "Ranking comercial enfocado en hidratación deportiva, gimnasio y bicicleta.",
    true,
    "Matte charcoal insulated sports water bottle with ergonomic flip spout resting on a wooden gym bench next to a rolled cotton towel and road cycling gloves in bright natural daylight"
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "owala-freesip-analisis-opiniones",
    "owala freesip analisis opiniones",
    "Owala FreeSip: Análisis, Tamaños 24/32/40 oz y Hermeticidad",
    "Prueba a fondo de la botella térmica Owala FreeSip: doble boquilla con sorbete integrado y trago libre, bloqueo antifugas, tamaños reales y comparativa con rivales.",
    ["Owala FreeSip", "Hydro Flask Flex Straw", "Stanley IceFlow Flip Straw"],
    ["owala freesip 24 oz vs 32 oz", "owala freesip opiniones", "boquilla freesip antifugas", "botella owala amazon"],
    "Reseña comercial profunda centrada en Owala FreeSip unificando todos sus tamaños.",
    true,
    "Close-up editorial photograph of a pastel coral and muted teal insulated stainless steel bottle with a hinged carry-loop flip lid resting on a bright travertine table with soft morning shadows"
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "yeti-rambler-chug-bottle-analisis-opiniones",
    "yeti rambler chug bottle analisis opiniones",
    "YETI Rambler Chug Bottle: Análisis, Resistencia y Prueba Real",
    "Análisis técnico de la botella térmica YETI Rambler con Chug Cap (18, 26 y 36 oz): acero 18/8 ultragrueso, retención de hielo, peso real y rivales en Amazon.",
    ["YETI Rambler Chug Cap", "Hydro Flask Wide Mouth", "Stanley IceFlow"],
    ["yeti rambler 26 oz opiniones", "tapon chug cap yeti", "botella yeti indestructible", "yeti rambler amazon"],
    "Reseña técnica comercial centrada en la botella YETI Rambler Chug Cap.",
    true,
    "Rugged deep navy heavy-gauge stainless steel insulated bottle with thick black twist-top spout sitting on a textured mountain granite rock during crisp golden hour sunlight"
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "hydro-flask-wide-mouth-flex-cap-analisis-opiniones",
    "hydro flask wide mouth flex cap analisis opiniones",
    "Hydro Flask Wide Mouth Flex Cap: Análisis y Prueba TempShield",
    "Evaluación completa de la Hydro Flask Wide Mouth con tapa Flex Cap (24, 32 y 40 oz): aislamiento TempShield, facilidad de limpieza, abolladuras y alternativas.",
    ["Hydro Flask Wide Mouth Flex Cap", "YETI Rambler Chug", "Owala FreeSip"],
    ["hydro flask 32 oz opiniones", "aislamiento tempshield", "hydro flask boca ancha", "hydro flask amazon"],
    "Reseña técnica profunda del modelo Hydro Flask Wide Mouth Flex Cap.",
    true,
    "Minimalist sage olive powder-coated wide-mouth insulated steel bottle with flexible black strap cap standing beside clear ice cubes on a bright Scandinavian stone kitchen counter"
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "stanley-iceflow-flip-straw-bottle-analisis",
    "stanley iceflow flip straw bottle analisis",
    "Stanley IceFlow Flip Straw Bottle: Análisis y Prueba Antifugas",
    "Análisis detallado de la botella Stanley IceFlow Flip Straw: sorbete abatible estanco, asa ergonómica, peso y comparativa frente al Quencher y Owala FreeSip.",
    ["Stanley IceFlow Flip Straw", "Owala FreeSip", "Hydro Flask Flex Straw"],
    ["stanley iceflow opiniones", "stanley con pajita antifugas", "stanley iceflow 650 ml", "botella stanley deportiva"],
    "Análisis individual del modelo Stanley IceFlow Flip Straw."
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "hydro-flask-wide-mouth-flex-straw-analisis",
    "hydro flask wide mouth flex straw analisis",
    "Hydro Flask Wide Mouth Flex Straw: Análisis de la Tapa Pajita",
    "Prueba práctica de la Hydro Flask Wide Mouth con tapa Flex Straw: hermeticidad real tumbada, caudal del sorbete, limpieza y diferencias con la Flex Cap.",
    ["Hydro Flask Flex Straw", "Owala FreeSip", "Stanley IceFlow"],
    ["hydro flask con pajita", "flex straw cap antifugas", "hydro flask flex straw opiniones"],
    "Análisis comercial del modelo Hydro Flask con tapa Flex Straw."
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "camelbak-chute-mag-vacuum-analisis",
    "camelbak chute mag vacuum analisis",
    "CamelBak Chute Mag Vacuum: Análisis del Tapón Magnético",
    "Revisión completa de la CamelBak Chute Mag de acero al vacío: tapón imantado que no golpea la nariz, flujo rápido para deporte y retención térmica real.",
    ["CamelBak Chute Mag Vacuum", "Takeya Actives", "YETI Rambler Chug"],
    ["camelbak chute mag acero", "botella tapon magnetico", "camelbak chute mag opiniones"],
    "Reseña individual de la botella CamelBak Chute Mag Vacuum."
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "camelbak-eddy-plus-vacuum-analisis",
    "camelbak eddy plus vacuum analisis",
    "CamelBak Eddy+ Vacuum: Análisis de la Válvula de Mordida",
    "Análisis de la CamelBak Eddy+ de acero inoxidable: boquilla de silicona con mordida antiderrame, mantenimiento higiénico y comparativa frente a Owala.",
    ["CamelBak Eddy+ Vacuum", "Owala FreeSip", "Contigo Autospout Ashland"],
    ["camelbak eddy plus acero", "boquilla mordida silicona", "camelbak eddy opiniones"],
    "Análisis individual de la botella CamelBak Eddy+ Vacuum."
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "camelbak-podium-steel-chill-ciclismo-analisis",
    "camelbak podium steel chill ciclismo analisis",
    "CamelBak Podium Steel y Chill: Análisis para Portabidón Bici",
    "Evaluación de los bidones térmicos CamelBak Podium Steel (acero 74 mm) y Podium Chill para ciclismo: caudal sin apretar, peso en cuadro y frío en verano.",
    ["CamelBak Podium Steel", "CamelBak Podium Chill", "Bivo Trio Insulated"],
    ["bidon acero ciclismo", "camelbak podium steel opiniones", "botella termica bicicleta 74 mm"],
    "Análisis comercial enfocado en CamelBak Podium Steel y Podium Chill."
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "takeya-actives-spout-bottle-analisis",
    "takeya actives spout bottle analisis",
    "Takeya Actives Spout Bottle: Análisis, Base de Silicona y Uso",
    "Análisis completo de la botella Takeya Actives de acero inoxidable: boquilla de flujo controlado, bota protectora incluida y comparativa con Iron Flask.",
    ["Takeya Actives", "Iron Flask Sports", "Hydro Flask Wide Mouth"],
    ["takeya actives opiniones", "botella takeya 32 oz", "takeya spout lid"],
    "Reseña comercial del modelo Takeya Actives."
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "iron-flask-sports-bottle-3-tapas-analisis",
    "iron flask sports bottle 3 tapas analisis",
    "Iron Flask Sports Bottle (3 Tapas): Análisis Calidad-Precio",
    "Prueba detallada de la Iron Flask de boca ancha con 3 tapas intercambiables incluidas: rendimiento térmico real, durabilidad de pintura y alternativas en Amazon.",
    ["Iron Flask Sports Bottle", "Takeya Actives", "Simple Modern Summit"],
    ["iron flask opiniones", "botella termica con 3 tapas", "iron flask 32 oz amazon"],
    "Reseña técnica de la botella Iron Flask con 3 tapas."
  ),
  tx(
    "botellas-termicas-deportivas",
    "single-product",
    "klean-kanteen-tkwide-analisis-opiniones",
    "klean kanteen tkwide analisis opiniones",
    "Klean Kanteen TKWide: Análisis del Aislamiento Climate Lock",
    "Revisión completa de la Klean Kanteen TKWide: rosca interna térmica, tapas Twist/Café/Loop intercambiables, certificación B Corp y acero 90% reciclado.",
    ["Klean Kanteen TKWide", "Hydro Flask Wide Mouth", "Chilly's Series 2"],
    ["klean kanteen tkwide opiniones", "climate lock klean kanteen", "botella ecologica acero"],
    "Análisis individual del modelo Klean Kanteen TKWide."
  ),
  tx(
    "botellas-termicas-deportivas",
    "product-type",
    "botellas-termicas-bicicleta-portabidon-74mm",
    "botellas termicas bicicleta portabidon 74mm",
    "Botellas Térmicas para Portabidón de Bicicleta (74 mm)",
    "Guía de compra de bidones y botellas térmicas de acero o polímero que encajan exactas en portabidones estándar de 74 mm sin vibrar ni rayar el cuadro.",
    ["CamelBak Podium Steel", "CamelBak Podium Chill", "Elite Nanofly", "Hydro Flask Standard Mouth"],
    ["bidon termico bici verano", "botella acero portabidon", "diametro portabidon bicicleta"],
    "Subcategoría específica para botellas térmicas compatibles con bicicletas."
  ),
  tx(
    "botellas-termicas-deportivas",
    "product-type",
    "botellas-termicas-boca-ancha-hielo",
    "botellas termicas boca ancha hielo",
    "Botellas Térmicas de Boca Ancha para Cubitos de Hielo Grandes",
    "Selección de botellas de boca ancha (≥ 5,5 cm) que permiten introducir hielo grande y limpiar el interior con cepillo sin esfuerzo en verano.",
    ["Hydro Flask Wide Mouth", "YETI Rambler Chug", "Iron Flask Wide Mouth", "Owala FreeSip"],
    ["termo boca ancha hielo", "botella facil de limpiar", "botella termica boca grande"],
    "Subcategoría orientada a botellas térmicas de boca ancha."
  ),
  tx(
    "botellas-termicas-deportivas",
    "product-type",
    "botellas-termicas-baratas-menos-25-euros",
    "botellas termicas baratas menos 25 euros",
    "Mejores Botellas Térmicas Económicas por Menos de 25 € / $25",
    "Comparativa de botellas térmicas asequibles en Amazon con acero 18/8 real y doble pared al vacío que aguantan 24 horas de frío sin gastar de más.",
    ["Iron Flask Sports", "Simple Modern Summit", "Laken Classic Inox", "Contigo Autospout Ashland"],
    ["botella termica buena y barata", "termo economico amazon", "botella acero menos 25 euros"],
    "Subcategoría por presupuesto accesible en Amazon."
  ),
  tx(
    "botellas-termicas-deportivas",
    "product-type",
    "botellas-termicas-con-filtro-agua-integrado",
    "botellas termicas con filtro agua integrado",
    "Botellas Térmicas con Filtro de Agua Integrado para Viaje",
    "Análisis de botellas térmicas filtrantes de carbón activo y microfiltración para beber agua de grifo o ruta sin sabor a cloro y siempre fría.",
    ["Brita Insulated Filtered", "LARQ Bottle Filtered", "LifeStraw Go Stainless", "Grayl UltraPress"],
    ["botella filtrante acero inoxidable", "botella termica filtro cloro", "lifestraw go acero"],
    "Subcategoría comercial de botellas térmicas con sistema de filtrado."
  ),
  tx(
    "botellas-termicas-deportivas",
    "brand",
    "mejores-botellas-owala-comparativa-modelos",
    "mejores botellas owala comparativa modelos",
    "Mejores Botellas Owala: Comparativa FreeSip, Twist y Sway",
    "Guía completa del catálogo Owala en Amazon: diferencias entre FreeSip original, FreeSip Twist para gas, FreeSip Sway, SmoothSip y modelos infantiles.",
    ["Owala FreeSip", "Owala FreeSip Twist", "Owala FreeSip Sway", "Owala SmoothSip", "Owala Kids FreeSip"],
    ["catalogo owala amazon", "cual botella owala elegir", "owala freesip vs twist"],
    "Guía comercial de marca cubriendo toda la gama Owala."
  ),
  tx(
    "botellas-termicas-deportivas",
    "brand",
    "mejores-botellas-hydro-flask-comparativa-modelos",
    "mejores botellas hydro flask comparativa modelos",
    "Mejores Botellas Hydro Flask: Comparativa de Series y Tapas",
    "Análisis de toda la gama Hydro Flask en Amazon: Wide Mouth, Standard Mouth, Trail Series ultraligera, All Around Tumbler y Food Jars.",
    ["Hydro Flask Wide Mouth", "Hydro Flask Standard Mouth", "Hydro Flask Trail Series", "Hydro Flask All Around"],
    ["catalogo hydro flask", "hydro flask wide vs standard", "que hydro flask comprar"],
    "Guía comercial completa de la marca Hydro Flask."
  ),
  tx(
    "botellas-termicas-deportivas",
    "vs-comparison",
    "owala-freesip-vs-hydro-flask-flex-straw",
    "owala freesip vs hydro flask flex straw",
    "Owala FreeSip vs Hydro Flask Flex Straw: ¿Cuál Comprar?",
    "Duelo cara a cara entre Owala FreeSip y Hydro Flask Wide Mouth Flex Straw: retención de hielo, boquilla, limpieza de siliconas, abolladuras y precio.",
    ["Owala FreeSip", "Hydro Flask Wide Mouth Flex Straw"],
    ["owala o hydro flask", "comparativa owala vs hydro flask", "mejor botella con pajita"],
    "Comparativa directa entre Owala FreeSip y Hydro Flask Flex Straw."
  ),
  tx(
    "botellas-termicas-deportivas",
    "vs-comparison",
    "hydro-flask-vs-yeti-rambler-comparativa",
    "hydro flask vs yeti rambler comparativa",
    "Hydro Flask vs YETI Rambler: Aislamiento, Peso y Dureza",
    "Enfrentamiento técnico entre Hydro Flask y YETI Rambler: grosor del acero 18/8, resistencia a caídas, tapas compatibles, peso lleno y relación calidad-precio.",
    ["Hydro Flask Wide Mouth", "YETI Rambler Chug"],
    ["yeti o hydro flask", "cual enfria mas yeti o hydro flask", "diferencia yeti hydro flask"],
    "Comparativa directa entre las marcas Hydro Flask y YETI Rambler."
  ),
  tx(
    "botellas-termicas-deportivas",
    "vs-comparison",
    "iron-flask-vs-takeya-actives-comparativa",
    "iron flask vs takeya actives comparativa",
    "Iron Flask vs Takeya Actives: Mejor Botella Calidad-Precio",
    "Comparativa directa entre Iron Flask y Takeya Actives en Amazon: tapas incluidas, bota de silicona, caudal deportivo, retención térmica y durabilidad.",
    ["Iron Flask Sports", "Takeya Actives"],
    ["iron flask o takeya", "mejor botella deportiva barata", "comparativa iron flask takeya"],
    "Duelo comercial calidad-precio entre Iron Flask y Takeya Actives."
  ),
  // INFO CLUSTER 1 (18)
  info(
    "botellas-termicas-deportivas",
    "tabla-equivalencias-onzas-mililitros-botellas",
    "tabla equivalencias onzas mililitros botellas termicas",
    "Equivalencias de Onzas (oz) a Mililitros en Botellas Térmicas",
    "Tabla exacta de conversión de 12, 16, 18, 20, 24, 30, 32, 36, 40 y 64 oz a ml y litros, con peso real lleno y altura aproximada para elegir talla.",
    ["Owala FreeSip 32 oz", "Hydro Flask Wide Mouth 32 oz"],
    ["cuanto es 32 oz en ml", "40 oz cuantos litros son", "24 oz en mililitros botella"],
    "Guía técnica de conversión de capacidades estadounidenses a métricas."
  ),
  info(
    "botellas-termicas-deportivas",
    "como-preenfriar-botella-termica-hielo-48-horas",
    "como preenfriar botella termica hielo 48 horas",
    "Cómo Preenfriar una Botella Térmica para que el Hielo Dure 48h",
    "Método físico paso a paso para templar en frío el acero inoxidable antes de cargar hielo grande y ganar hasta 14 horas adicionales de agua helada.",
    ["YETI Rambler Chug", "Hydro Flask Wide Mouth"],
    ["truco agua fria mas horas termo", "hielo grande vs hielo picado termo", "climatizar botella termica"],
    "Guía práctica de física térmica para maximizar retención en frío."
  ),
  info(
    "botellas-termicas-deportivas",
    "por-que-suda-botella-termica-condensacion-exterior",
    "por que suda botella termica condensacion exterior",
    "Por Qué Suda una Botella Térmica por Fuera y Cómo Diagnosticarlo",
    "Descubre cuándo la condensación en el cuello es normal y cuándo indica rotura del vacío por golpe o defecto de fábrica con prueba casera en 2 minutos.",
    ["Hydro Flask Wide Mouth", "Owala FreeSip"],
    ["mi termo se moja por fuera", "condensacion botella acero inoxidable", "como saber si termo perdio vacio"],
    "Diagnóstico técnico de condensación y pérdida de aislamiento al vacío."
  ),
  info(
    "botellas-termicas-deportivas",
    "cuanto-pesa-botella-termica-llena-mochila",
    "cuanto pesa botella termica llena mochila",
    "Cuánto Pesa Llena una Botella de 500 ml, 750 ml, 1 L y 1,2 L",
    "Cálculo real del peso vacío más agua en mochilas escolares, universitarias y de trekking para evitar sobrecarga cervical sin quedarte corto de hidratación.",
    ["24Bottles Clima 500 ml", "Hydro Flask Trail Series"],
    ["peso botella 1 litro llena", "botella termica ligera mochila", "cuanto pesa stanley 40 oz lleno"],
    "Guía ergonómica de pesos reales en transporte diario."
  ),
  info(
    "botellas-termicas-deportivas",
    "hidratacion-gimnasio-cuanta-agua-beber-entrenamiento",
    "cuanta agua llevar gimnasio botella termica",
    "Qué Capacidad de Botella Llevar al Gimnasio Según tu Entreno",
    "Cálculo práctico de reposición hídrica por hora de fuerza, HIIT o cardio y por qué la apertura a una mano y el flujo de boquilla importan al entrenar.",
    ["Takeya Actives 32 oz", "CamelBak Chute Mag"],
    ["tamaño botella gimnasio", "botella 750 ml o 1 litro gym", "hidratacion entrenamiento fuerza"],
    "Guía informativa de capacidad óptima de botella deportiva."
  ),
  info(
    "botellas-termicas-deportivas",
    "bebidas-con-gas-en-botella-termica-sobrepresion",
    "se puede meter bebidas con gas botella termica",
    "¿Se Pueden Llevar Bebidas con Gas en una Botella Térmica?",
    "Explicación física de la sobrepresión por CO2 en cierres herméticos, riesgos de salpicadura con pajita integrada y qué tapas sí toleran agua con gas.",
    ["Owala FreeSip Twist", "BrüMate Era"],
    ["agua con gas en termo acero", "refrescos en botella termica", "presion co2 botella cerrada"],
    "Guía de seguridad y compatibilidad con bebidas carbonatadas."
  ),
  info(
    "botellas-termicas-deportivas",
    "electrolitos-isotonicos-botella-acero-inoxidable",
    "electrolitos bebidas isotonicas botella acero inoxidable",
    "¿Dañan los Electrolitos y Sales Minerales el Acero Inoxidable?",
    "Efecto real del sodio, ácido cítrico y bebidas isotónicas sobre el acero 18/8, cómo evitar corrosión por picadura y protocolo de enjuague tras entrenar.",
    ["CamelBak Podium Steel", "Klean Kanteen TKWide"],
    ["isotonico en botella de acero", "sales minerales oxidan termo", "limpiar electrolitos botella"],
    "Guía química sobre isotónicos y electrolitos en botellas metálicas."
  ),
  info(
    "botellas-termicas-deportivas",
    "boca-ancha-vs-boca-estrecha-botellas-termicas",
    "boca ancha vs boca estrecha botella termica",
    "Boca Ancha vs Boca Estrecha: Impacto en Frío, Hielo y Limpieza",
    "Comparativa física de intercambio térmico, comodidad al beber caminando, entrada de hielo y acceso de cepillos entre cuellos de 3,5 cm y 5,8 cm.",
    ["Hydro Flask Wide Mouth", "Hydro Flask Standard Mouth"],
    ["ventajas boca ancha botella", "termo cuello estrecho conserva mas", "que boca elegir botella"],
    "Comparación técnica conceptual entre diseños de boca."
  ),
  info(
    "botellas-termicas-deportivas",
    "por-que-no-meter-botella-termica-congelador",
    "se puede meter botella termica congelador",
    "Por Qué Nunca Debes Meter una Botella Térmica en el Congelador",
    "Qué ocurre físicamente con el vacío y la expansión del agua al congelarse en doble pared de acero y por qué enfría menos que añadir hielo.",
    ["Iron Flask Sports", "Stanley IceFlow"],
    ["termo en el congelador se rompe", "enfriar botella acero freezer", "expansion hielo acero inoxidable"],
    "Guía preventiva sobre congelador y microondas en termos."
  ),
  info(
    "botellas-termicas-deportivas",
    "efecto-color-exterior-botella-sol-playa",
    "influye color botella termica sol playa",
    "¿Calienta Más el Sol una Botella Negra que una Blanca en Playa?",
    "Análisis termodinámico de absorción solar en pintura powder-coat negra frente a blanca y cómo el vacío interior frena la transferencia de calor.",
    ["YETI Rambler Chug", "Chilly's Series 2"],
    ["termo negro al sol se calienta", "color botella termica verano", "botella termica playa arena"],
    "Explicación física del efecto del color exterior bajo radiación solar."
  ),
  info(
    "botellas-termicas-deportivas",
    "botella-termica-playa-evitar-arena-rosca",
    "proteger botella termica arena playa rosca",
    "Cómo Evitar que la Arena de la Playa Arruine la Rosca de tu Termo",
    "Consejos prácticos para proteger juntas de silicona y roscas finas frente a granos de sílice, limpiar mecanismos atascados y evitar fugas en verano.",
    ["YETI Rambler Chug", "Owala FreeSip"],
    ["arena en tapa botella termica", "limpiar rosca botella playa", "botella para playa hielo"],
    "Guía práctica de uso y protección en entornos de playa."
  ),
  info(
    "botellas-termicas-deportivas",
    "diccionario-tapas-botellas-chug-straw-flip-autoseal",
    "tipos tapas botellas termicas chug straw flip autoseal",
    "Tipos de Tapas de Botellas: Chug, Straw, Flip, Autoseal y 360°",
    "Diccionario visual y práctico de todos los sistemas de cierre térmico para saber cuál sella al 100% en mochila, cuál gotea y cuál se limpia más fácil.",
    ["Owala FreeSip", "Contigo West Loop", "YETI Chug Cap"],
    ["que es chug cap", "diferencia tapa flip y straw", "mejor cierre antifugas termo"],
    "Guía educativa sobre los sistemas de cierre del mercado."
  ),
  info(
    "botellas-termicas-deportivas",
    "botella-termica-vs-bolsa-hidratacion-senderismo",
    "botella termica vs bolsa hidratacion camelbak senderismo",
    "Botella Térmica de Acero vs Bolsa de Hidratación en Senderismo",
    "Comparativa práctica en ruta: peso en vacío, mantenimiento de agua fresca a 35 °C, facilidad de recarga en fuentes y limpieza frente a moho en tubos.",
    ["Hydro Flask Trail Series", "CamelBak Chute Mag"],
    ["camelbak o botella termica trekking", "hidratacion montaña verano", "ventajas botella acero ruta"],
    "Comparativa de uso entre botella rígida térmica y vejiga flexible."
  ),
  info(
    "botellas-termicas-deportivas",
    "como-evitar-agua-congelada-boquilla-invierno",
    "evitar agua congelada botella senderismo invierno",
    "Cómo Evitar que se Congele el Agua en tu Botella en Invierno",
    "Trucos de alpinismo y trekking bajo cero: por qué llevar el termo boca abajo, evitar pajitas con agua retenida y usar fundas aislantes en la tapa.",
    ["Thermos Ultimate Series MK2", "Stanley Classic Legendary"],
    ["termo montaña bajo cero", "boquilla congelada trekking", "llevar botella boca abajo nieve"],
    "Guía técnica de hidratación invernal y alta montaña."
  ),
  info(
    "botellas-termicas-deportivas",
    "batidos-proteina-botella-termica-como-evitar-grumos-olor",
    "llevar batido proteinas botella termica acero olor",
    "Llevar Batidos de Proteína en Botella Térmica: Grumos y Olor",
    "Por qué el suero lácteo genera olor sulfuroso en pocas horas dentro del acero, cuánto tiempo aguanta refrigerado y cómo limpiarlo de inmediato.",
    ["BlenderBottle Radian Insulated", "Ice Shaker Stainless"],
    ["shaker acero inoxidable olor", "proteina en termo frio", "quitar olor batido botella"],
    "Guía de uso e higiene para suplementación deportiva en botellas térmicas."
  ),
  info(
    "botellas-termicas-deportivas",
    "por-que-termo-aguanta-mas-horas-frio-que-calor",
    "por que termo mantiene mas horas frio que calor",
    "Por Qué un Termo Mantiene el Frío el Doble de Horas que el Calor",
    "Explicación clara del diferencial térmico respecto a la temperatura ambiente (22 °C) y el calor latente de fusión del hielo frente al agua caliente.",
    ["Stanley Classic Legendary", "YETI Rambler Chug"],
    ["fisica termo calor vs frio", "por que se enfria antes el cafe", "calor latente hielo termo"],
    "Explicación divulgativa de física térmica real."
  ),
  info(
    "botellas-termicas-deportivas",
    "como-colgar-botella-termica-mochila-mosqueton",
    "como colgar botella termica mochila sin que balancee",
    "Cómo Llevar una Botella Térmica de 1 Litro en la Mochila sin Golpes",
    "Por qué colgar 1,4 kg de un mosquetón lateral fatiga la espalda y rompe asas flexibles, frente a bolsillos elásticos, fundas con correa y reparto de carga.",
    ["Hydro Flask Flex Cap", "Funda Bandolera Neopreno 1L"],
    ["llevar botella 1 litro mochila", "asa paracord botella termica", "mosqueton botella acero"],
    "Guía práctica de transporte ergonómico de botellas grandes."
  ),
  info(
    "botellas-termicas-deportivas",
    "huella-carbono-botella-acero-vs-plastico-desechable",
    "cuanto tarda botella acero compensar huella carbono plastico",
    "Sostenibilidad Real: Cuándo Compensa una Botella de Acero al Plástico",
    "Análisis basado en ciclos de vida (LCA): cuántos usos necesita una botella térmica de acero inoxidable para amortizar su huella frente al PET desechable.",
    ["24Bottles Clima Bottle", "Klean Kanteen TKWide"],
    ["botella acero impacto ambiental", "cuantos usos amortiza termo", "acero reciclado 90 botellas"],
    "Guía informativa sobre sostenibilidad y análisis de ciclo de vida."
  ),

  // =========================================================================
  // CLUSTER 2: vasos-termicos-tumblers (21 TX + 19 INFO = 40)
  // =========================================================================
  tx(
    "vasos-termicos-tumblers",
    "top-ranking",
    "mejores-vasos-termicos-asa-sorbete-tumblers",
    "mejores vasos termicos asa sorbete tumblers",
    "Mejores Vasos Térmicos con Asa y Sorbete (Estilo Tumbler)",
    "Ranking actualizado de los mejores vasos térmicos con asa y pajita de 30 y 40 oz: Stanley Quencher H2.0, ProTour, Simple Modern Trek, BrüMate Era y YETI.",
    ["Stanley Quencher H2.0", "Stanley Quencher ProTour", "Simple Modern Trek", "BrüMate Era", "YETI Rambler Straw Mug"],
    ["mejor vaso termico 40 oz", "vaso termico con pajita y asa", "alternativas stanley quencher", "tumbler acero inoxidable"],
    "Ranking pilar comercial de vasos térmicos tipo tumbler con asa y sorbete.",
    true,
    "Hero editorial photograph of three insulated handled travel tumblers with reusable straws in cream, terracotta, and cobalt blue lined up on a sunlit marble counter with crystal ice cubes"
  ),
  tx(
    "vasos-termicos-tumblers",
    "top-ranking",
    "mejores-vasos-termicos-antifugas-para-coche",
    "mejores vasos termicos antifugas para coche",
    "Mejores Vasos Térmicos Antifugas para el Posavasos del Coche",
    "Selección de los mejores vasos térmicos estrechos en la base (≤ 7,6 cm) y 100% herméticos para conducir sin derrames ni manchas en el salpicadero.",
    ["Stanley Quencher ProTour", "BrüMate Era", "YETI Rambler Stronghold", "Owala FreeSip Sway", "Contigo West Loop"],
    ["vaso termico coche antifugas", "termo posavasos coche", "vaso con pajita que no gotea"],
    "Ranking pilar para vasos térmicos compatibles con coche y cierre antifugas."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "stanley-quencher-h20-flowstate-analisis-opiniones",
    "stanley quencher h20 flowstate analisis opiniones",
    "Stanley Quencher H2.0 FlowState: Análisis, Tamaños y Prueba Real",
    "Análisis honesto del viral Stanley Quencher H2.0 FlowState (30 y 40 oz): retención de hielo de 48 h, tapa 3 posiciones, peso lleno, fugas y rivales directos.",
    ["Stanley Quencher H2.0 FlowState", "Stanley Quencher ProTour", "Simple Modern Trek"],
    ["stanley quencher 40 oz opiniones", "stanley quencher 1.2 litros", "tapa flowstate gotea", "stanley quencher amazon"],
    "Análisis comercial individual definitivo del Stanley Quencher H2.0 FlowState.",
    true,
    "Matte cream oversized tapered insulated tumbler with sturdy side handle and reusable straw resting snugly inside a modern minimalist car center console cup holder in crisp morning light"
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "stanley-quencher-protour-flip-straw-analisis",
    "stanley quencher protour flip straw analisis",
    "Stanley Quencher ProTour Flip Straw: Análisis del Modelo Antifugas",
    "Prueba del nuevo Stanley Quencher ProTour con tapa abatible Flip Straw 100% antifugas: diferencias exactas frente al H2.0 y si merece el salto de precio.",
    ["Stanley Quencher ProTour", "Stanley Quencher H2.0", "BrüMate Era"],
    ["stanley protour opiniones", "stanley quencher antifugas", "stanley protour 40 oz amazon"],
    "Reseña individual del Stanley Quencher ProTour Flip Straw."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "simple-modern-trek-tumbler-analisis-opiniones",
    "simple modern trek tumbler analisis opiniones",
    "Simple Modern Trek Tumbler: Análisis de la Alternativa a Stanley",
    "Revisión técnica del vaso Simple Modern Trek (30 y 40 oz): peso más ligero, dos pajitas incluidas, base para coche y por qué compite al tú por tú con Stanley.",
    ["Simple Modern Trek Tumbler", "Stanley Quencher H2.0", "Hydro Flask All Around"],
    ["simple modern trek 40 oz opiniones", "alternativa barata stanley", "simple modern vaso termico"],
    "Reseña comercial individual del Simple Modern Trek Tumbler."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "brumate-era-leakproof-tumbler-analisis",
    "brumate era leakproof tumbler analisis",
    "BrüMate Era 40 oz: Análisis del Tumbler 100% Hermético con Gas",
    "Análisis completo del BrüMate Era con tapa Ü-Turn y pajita de acero ColdKey: cierre hermético real incluso tumbado y compatible con bebidas carbonatadas.",
    ["BrüMate Era 40 oz", "Stanley Quencher ProTour", "YETI Rambler Straw Mug"],
    ["brumate era opiniones", "vaso termico antifugas con pajita", "brumate era amazon"],
    "Análisis individual del vaso térmico BrüMate Era."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "yeti-rambler-straw-mug-analisis-opiniones",
    "yeti rambler straw mug analisis opiniones",
    "YETI Rambler Straw Mug (35 / 42 oz): Análisis y Prueba de Hielo",
    "Evaluación técnica del YETI Rambler con asa elevada y tapa de pajita: acero de calibre industrial, apto para lavavajillas y comparativa con Stanley Quencher.",
    ["YETI Rambler Straw Mug", "Stanley Quencher H2.0", "Hydro Flask All Around"],
    ["yeti rambler 42 oz opiniones", "vaso yeti con asa y pajita", "yeti rambler straw mug amazon"],
    "Análisis individual del YETI Rambler Straw Mug."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "hydro-flask-all-around-travel-tumbler-analisis",
    "hydro flask all around travel tumbler analisis",
    "Hydro Flask All Around Travel Tumbler: Análisis y Pajita Flexible",
    "Análisis del vaso con asa Hydro Flask All Around (32 y 40 oz): sorbete flexible de silicona, agarre ligero, pintura antideslizante y rendimiento de hielo.",
    ["Hydro Flask All Around Travel Tumbler", "Stanley Quencher H2.0", "Simple Modern Trek"],
    ["hydro flask tumbler 40 oz opiniones", "hydro flask con asa", "all around travel tumbler"],
    "Reseña individual del Hydro Flask All Around Travel Tumbler."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "owala-40oz-tumbler-analisis-opiniones",
    "owala 40oz tumbler analisis opiniones",
    "Owala 40 oz Tumbler: Análisis del Vaso 2-en-1 con Asa Ambidiestra",
    "Prueba detallada del Owala Tumbler de 40 oz: tapa 2-en-1 para beber con sorbete o a sorbo directo, asa cómoda para zurdos/diestros y retención térmica.",
    ["Owala 40oz Tumbler", "Stanley Quencher H2.0", "Owala FreeSip Sway"],
    ["owala tumbler 40 oz opiniones", "vaso owala con asa", "owala tumbler vs stanley"],
    "Análisis individual del Owala 40 oz Tumbler."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "owala-freesip-sway-analisis-opiniones",
    "owala freesip sway analisis opiniones",
    "Owala FreeSip Sway: Análisis del Híbrido Antifugas para Coche",
    "Revisión del Owala FreeSip Sway: combina la base estrecha para posavasos de un tumbler con el cierre 100% hermético FreeSip y asa tipo cubo.",
    ["Owala FreeSip Sway", "Owala FreeSip", "Stanley Quencher ProTour"],
    ["owala freesip sway opiniones", "owala sway 30 oz 40 oz", "owala para coche"],
    "Reseña individual del modelo Owala FreeSip Sway."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "stanley-iceflow-flip-straw-tumbler-analisis",
    "stanley iceflow flip straw tumbler analisis",
    "Stanley IceFlow Flip Straw Tumbler (890 ml): Análisis Completo",
    "Evaluación del Stanley IceFlow Tumbler de 30 oz con asa superior abatible y pajita hermética: ideal para gimnasio, coche y escritorio sin derrames.",
    ["Stanley IceFlow Flip Straw Tumbler", "Stanley Quencher H2.0", "Owala FreeSip Sway"],
    ["stanley iceflow tumbler 30 oz", "stanley con asa arriba", "iceflow opiniones"],
    "Análisis comercial del Stanley IceFlow Flip Straw Tumbler."
  ),
  tx(
    "vasos-termicos-tumblers",
    "single-product",
    "contigo-streeterville-desk-mug-analisis",
    "contigo streeterville desk mug analisis",
    "Contigo Streeterville Tumbler y Desk Mug: Análisis de Oficina",
    "Análisis del Contigo Streeterville con base antideslizante de silicona y tapa antisalpicaduras: el vaso térmico práctico y económico para escritorio.",
    ["Contigo Streeterville", "Simple Modern Classic", "YETI Rambler Mug"],
    ["contigo streeterville opiniones", "taza termica escritorio contigo", "vaso contigo pajita"],
    "Reseña individual de la línea Contigo Streeterville."
  ),
  tx(
    "vasos-termicos-tumblers",
    "product-type",
    "vasos-termicos-posavasos-coche-base-estrecha",
    "vasos termicos posavasos coche base estrecha",
    "Vasos Térmicos que Caben en el Posavasos del Coche (≤ 7,6 cm)",
    "Listado verificado de tumblers y botellas con base cónica estrecha que encajan en coches europeos y americanos sin adaptadores ni balanceos.",
    ["Stanley Quencher H2.0", "Simple Modern Trek", "Contigo West Loop", "Owala FreeSip Sway"],
    ["termo que quepa en el coche", "medida posavasos coche vaso termico", "botella base estrecha coche"],
    "Subcategoría específica para encaje en portavasos automotrices."
  ),
  tx(
    "vasos-termicos-tumblers",
    "product-type",
    "vasos-termicos-escritorio-oficina-sin-derrames",
    "vasos termicos escritorio oficina sin derrames",
    "Vasos Térmicos de Escritorio para Oficina y Teletrabajo",
    "Comparativa de vasos y tazas térmicas con base silenciosa antideslizante para mantener agua fría o café junto al portátil sin condensación ni vuelcos.",
    ["YETI Rambler 14 oz Mug", "Contigo Streeterville", "Stanley Quencher 30 oz", "Ember Mug 2"],
    ["vaso termico escritorio ordenador", "taza termica oficina sin condensacion", "vaso agua mesa estudio"],
    "Subcategoría orientada a escritorio, estudio y teletrabajo."
  ),
  tx(
    "vasos-termicos-tumblers",
    "product-type",
    "vasos-termicos-grandes-1-litro-40-oz",
    "vasos termicos grandes 1 litro 40 oz",
    "Vasos Térmicos Grandes de 1,2 Litros (40 oz): Cuál Elegir",
    "Guía de compra de vasos de gran formato (1,18 L) para hidratarte toda la mañana con una sola recarga, analizando ergonomía del asa y peso lleno.",
    ["Stanley Quencher 40 oz", "Simple Modern Trek 40 oz", "BrüMate Era 40 oz", "YETI Rambler 42 oz"],
    ["vaso termico 1.2 litros", "vaso gigante con pajita", "mejor tumbler 40 oz amazon"],
    "Subcategoría por capacidad extragrande de 40 oz / 1,2 L."
  ),
  tx(
    "vasos-termicos-tumblers",
    "product-type",
    "vasos-termicos-cerveza-cocteles-pint-frio",
    "vasos termicos cerveza cocteles pint frio",
    "Vasos Térmicos para Cerveza, Latas y Cócteles Fríos en Terraza",
    "Comparativa de pintas térmicas y enfriadores 3-en-1 de acero inoxidable para conservar cerveza, tónica y combinados helados en verano sin aguarlos.",
    ["YETI Rambler Stackable Pint", "Stanley Stacking Beer Pint", "BrüMate Hopsulator Trio", "Corkcicle Tumbler"],
    ["vaso termico cerveza fria", "enfriador latas acero inoxidable", "yeti pint opiniones"],
    "Subcategoría de pintas térmicas y enfriadores de latas."
  ),
  tx(
    "vasos-termicos-tumblers",
    "brand",
    "mejores-termos-vasos-stanley-comparativa-modelos",
    "mejores termos vasos stanley comparativa modelos",
    "Mejores Termos y Vasos Stanley: Comparativa de Toda la Gama",
    "Guía completa de la marca Stanley 1913 en Amazon: diferencias entre Quencher H2.0, ProTour, IceFlow, Classic Legendary, AeroLight y Food Jar.",
    ["Stanley Quencher H2.0", "Stanley Quencher ProTour", "Stanley IceFlow", "Stanley Classic 1L", "Stanley AeroLight"],
    ["que stanley comprar", "modelos stanley amazon", "catalogo stanley 1913"],
    "Guía comercial de marca cubriendo todo el ecosistema Stanley."
  ),
  tx(
    "vasos-termicos-tumblers",
    "brand",
    "mejores-vasos-botellas-simple-modern-comparativa",
    "mejores vasos botellas simple modern comparativa",
    "Mejores Vasos y Botellas Simple Modern: Trek, Classic y Summit",
    "Análisis de la gama Simple Modern en Amazon: por qué arrasa en valoraciones calidad-precio con sus tumblers Trek, Classic y botellas deportivas Summit.",
    ["Simple Modern Trek", "Simple Modern Classic", "Simple Modern Summit", "Simple Modern Kids"],
    ["simple modern opiniones marca", "simple modern trek vs classic", "botellas simple modern amazon"],
    "Guía comercial de la marca Simple Modern."
  ),
  tx(
    "vasos-termicos-tumblers",
    "vs-comparison",
    "stanley-quencher-h20-vs-owala-freesip",
    "stanley quencher h20 vs owala freesip",
    "Stanley Quencher H2.0 vs Owala FreeSip: ¿Cuál Conviene Más?",
    "Comparativa definitiva entre los dos iconos virales de Amazon: hermeticidad en mochila, posavasos de coche, retención de hielo, limpieza y precio.",
    ["Stanley Quencher H2.0", "Owala FreeSip"],
    ["stanley o owala", "diferencias stanley quencher y owala freesip", "cual es mejor stanley o owala"],
    "Duelo directo entre Stanley Quencher H2.0 y Owala FreeSip."
  ),
  tx(
    "vasos-termicos-tumblers",
    "vs-comparison",
    "stanley-quencher-h20-vs-simple-modern-trek",
    "stanley quencher h20 vs simple modern trek",
    "Stanley Quencher H2.0 vs Simple Modern Trek: ¿Merece Pagar Más?",
    "Duelo cara a cara en tamaño 40 oz: prueba de hielo, fugas en tapa, peso en mano, acabado exterior y ahorro real comprando Simple Modern Trek.",
    ["Stanley Quencher H2.0", "Simple Modern Trek"],
    ["simple modern vs stanley", "stanley quencher o simple modern trek", "mejor tumbler 40 oz calidad precio"],
    "Comparativa directa Stanley Quencher H2.0 vs Simple Modern Trek."
  ),
  tx(
    "vasos-termicos-tumblers",
    "vs-comparison",
    "stanley-quencher-h20-vs-protour-diferencias",
    "stanley quencher h20 vs protour diferencias",
    "Stanley Quencher H2.0 vs Quencher ProTour: Todas las Diferencias",
    "Comparamos tapa FlowState abierta frente a Flip Straw antifugas, peso, facilidad de limpieza, compatibilidad de accesorios y para quién merece cada uno.",
    ["Stanley Quencher H2.0", "Stanley Quencher ProTour"],
    ["diferencia quencher h20 y protour", "stanley protour vale la pena", "tapa protour compatible h20"],
    "Comparativa directa entre las dos versiones del Stanley Quencher."
  ),
  // INFO CLUSTER 2 (19)
  info(
    "vasos-termicos-tumblers",
    "tienen-plomo-vasos-stanley-sello-vacio-explicacion",
    "tienen plomo vasos stanley sello vacio explicacion",
    "¿Tienen Plomo los Vasos Stanley y Otros Termos? Explicación Real",
    "Explicación técnica sin alarmismo sobre el pellet de soldadura con plomo bajo la base de acero en termos al vacío, cuándo es seguro y qué marcas no lo usan.",
    ["Owala FreeSip", "Hydro Flask Wide Mouth", "Stanley Quencher H2.0"],
    ["plomo en termos stanley verdad", "test plomo vasos termicos", "termos sin plomo en la base"],
    "Artículo de altísima tendencia en Google Trends sobre seguridad y plomo en termos."
  ),
  info(
    "vasos-termicos-tumblers",
    "que-hacer-si-se-cae-disco-base-termo",
    "se despego disco inferior base termo plomo garantia",
    "¿Qué Pasa si se Cae el Disco Circular de la Base de tu Termo?",
    "Por qué nunca debes seguir usando un termo si la tapa metálica inferior se desprende y expone el sello de vacío, y cómo tramitar la garantía oficial.",
    ["Hydro Flask Wide Mouth", "Bota Protectora Silicona 7.5 cm"],
    ["tapa inferior termo desprendida", "pellet sellado vacio expuesto", "garantia stanley base rota"],
    "Guía de seguridad práctica ante daños en la base de termos al vacío."
  ),
  info(
    "vasos-termicos-tumblers",
    "como-identificar-stanley-quencher-falso-original",
    "como saber si un vaso stanley es original o falso",
    "Cómo Identificar un Stanley Quencher Original vs Falsificación",
    "Guía de verificación en 9 puntos clave: peso exacto en báscula, rosca interna, grabado del logo y base, colocación de la pajita y caja original.",
    ["Stanley Quencher H2.0 FlowState", "Stanley Quencher ProTour"],
    ["stanley original vs replica", "detectar termo stanley falso", "codigo base stanley autentico"],
    "Tendencia de búsqueda muy alta para evitar imitaciones sin aislamiento real."
  ),
  info(
    "vasos-termicos-tumblers",
    "medida-posavasos-coche-diametro-vasos-termicos",
    "medida estandar posavasos coche diametro vaso termico",
    "Diámetro de Posavasos de Coche: Cómo Saber si tu Termo Encaja",
    "Medidas reales de portavasos en coches europeos y americanos (7,0 a 8,2 cm), cómo medir tu consola en 10 segundos y cuándo usar un expansor.",
    ["Stanley Quencher H2.0", "Adaptador Expansor Posavasos Coche"],
    ["diametro base stanley 40 oz", "posavasos coche centimetros", "botella 1 litro en coche"],
    "Guía técnica de dimensiones físicas para conductores."
  ),
  info(
    "vasos-termicos-tumblers",
    "peligro-llevar-termo-acero-suelto-coche-frenazo",
    "seguridad vial llevar botella acero suelta coche",
    "Por Qué Nunca Llevar un Termo de 1,5 kg Suelto en el Coche",
    "Física del efecto proyectil a 50 km/h (más de 35 kg de fuerza de impacto) y cómo sujetar correctamente tumblers y botellas metálicas en el habitáculo.",
    ["Adaptador Posavasos Antivibracion", "Contigo West Loop"],
    ["botella acero accidente coche", "donde guardar termo en el coche", "seguridad vial objetos sueltos"],
    "Guía de seguridad vial y transporte en automóvil."
  ),
  info(
    "vasos-termicos-tumblers",
    "ergonomia-vaso-40-oz-peso-muneca-escritorio",
    "peso vaso 40 oz lleno dolor muneca ergonomia",
    "Vasos de 40 oz vs 30 oz: Ergonomía del Asa y Peso Real en Mano",
    "Cuánto pesa un tumbler de 1,18 L lleno con hielo (~1,7 kg), qué usuarios prefieren 30 oz (890 ml) y cómo elegir una empuñadura cómoda para estudiar o trabajar.",
    ["Stanley Quencher 30 oz", "Simple Modern Trek 30 oz"],
    ["stanley 30 oz o 40 oz cual elegir", "vaso 40 oz demasiado pesado", "peso vaso termico lleno"],
    "Guía ergonómica para decidir entre formatos de 30 oz y 40 oz."
  ),
  info(
    "vasos-termicos-tumblers",
    "cuanto-dura-hielo-vaso-pajita-vs-botella-cerrada",
    "cuanto dura hielo vaso con pajita vs botella cerrada",
    "Cuánto Dura el Hielo en un Tumbler con Pajita vs Botella Cerrada",
    "Diferencia física real entre una tapa perforada con sorbete y un tapón hermético de rosca a 22 °C y 32 °C ambiente, con tabla comparativa por horas.",
    ["YETI Rambler Chug", "Stanley Quencher H2.0"],
    ["pierde frio vaso con pajita", "retencion hielo 48 horas real", "termo o tumbler para frio"],
    "Comparativa térmica entre formato tumbler abierto y botella sellada."
  ),
  info(
    "vasos-termicos-tumblers",
    "por-que-gotea-tapa-con-pajita-cambios-temperatura",
    "por que sale agua por la pajita botella termica",
    "Por Qué Escupe Agua la Pajita de una Botella Térmica (Efecto Sifón)",
    "Explicación física de la expansión del aire interior con bebidas templadas, calor del coche o altitud, y truco de 2 segundos para despresurizar antes de abrir.",
    ["Owala FreeSip", "Stanley IceFlow Flip Straw"],
    ["pajita botella tira agua sola", "efecto sifon vaso termico", "presion interna botella pajita"],
    "Solución a un problema cotidiano muy consultado en Google."
  ),
  info(
    "vasos-termicos-tumblers",
    "que-capacidad-vaso-necesitas-beber-2-litros-dia",
    "que capacidad botella elegir para beber 2 litros agua dia",
    "Qué Capacidad de Vaso Elegir para Cumplir 2 Litros de Agua al Día",
    "Cálculo de recargas diarias según tamaño (500 ml, 750 ml, 900 ml y 1,2 L) y hábitos psicológicos que duplican la hidratación en escritorio y estudio.",
    ["Stanley Quencher 40 oz", "Owala FreeSip 32 oz"],
    ["cuantas recargas botella 750 ml", "como beber mas agua trabajando", "mejor tamaño vaso escritorio"],
    "Guía práctica de hidratación diaria para estudiantes y oficinas."
  ),
  info(
    "vasos-termicos-tumblers",
    "pajitas-silicona-vs-acero-vs-tritan-vasos-termicos",
    "pajitas silicona vs acero vs tritan cual es mejor",
    "Pajitas de Silicona vs Acero vs Tritan: Seguridad, Higiene y Uso",
    "Ventajas y riesgos de cada material de sorbete reutilizable (golpes dentales en coche con acero rígido, retención de olores en silicona y durabilidad del Tritan).",
    ["Kit Sorbetes Tritan Silicona 40 oz", "Owala Pajitas Repuesto"],
    ["mejor material sorbete reutilizable", "pajita acero peligro coche", "sorbetes libres bpa"],
    "Comparativa técnica de materiales de pajitas y sorbetes."
  ),
  info(
    "vasos-termicos-tumblers",
    "como-hacer-antifugas-stanley-quencher-kit-silicona",
    "como evitar que gotee stanley quencher tapones silicona",
    "Cómo Reducir Fugas en un Stanley Quencher con Tapones de Silicona",
    "Cómo se instalan las 3 piezas de un kit Spill Stopper (junta de pajita, tapón de boca y capuchón), qué fugas eliminan y qué límites siguen teniendo.",
    ["Kit Spill Stopper Silicona Stanley Quencher", "Stanley Quencher ProTour"],
    ["stanley quencher gotea solucion", "spill stopper stanley como poner", "antiderrames stanley h20"],
    "Tutorial práctico muy buscado por propietarios de Stanley Quencher."
  ),
  info(
    "vasos-termicos-tumblers",
    "se-puede-beber-cafe-caliente-con-pajita-termo",
    "se puede beber cafe caliente con pajita vaso termico",
    "¿Es Seguro Beber Café o Té Caliente con Pajita en un Tumbler?",
    "Riesgos de quemadura en el paladar por succión directa a > 65 °C, deformación de sorbetes plásticos y qué temperaturas son seguras al usar tapas giratorias.",
    ["Stanley Quencher H2.0", "Fellow Carter Move Mug"],
    ["pajita para bebidas calientes", "temperatura segura beber cafe", "tapa flowstate sin pajita"],
    "Guía de seguridad de uso con bebidas calientes en tumblers."
  ),
  info(
    "vasos-termicos-tumblers",
    "beber-con-pajita-todo-el-dia-higiene-salud-dental",
    "beber con pajita reutilizable ventajas salud dental",
    "Beber Agua con Pajita Reutilizable a Diario: Pros y Contras Reales",
    "Qué dicen dentistas y especialistas sobre tinción dental con té/café frío, aerofagia y limpieza diaria obligatoria del interior del sorbete.",
    ["Owala FreeSip", "Cepillos Limpieza Pajitas Acero"],
    ["es bueno beber con sorbete", "pajita mancha dientes cafe", "higiene pajitas reutilizables"],
    "Guía informativa sobre hábitos de uso diario con sorbete."
  ),
  info(
    "vasos-termicos-tumblers",
    "como-limpiar-tapas-magneticas-correderas-biofilm",
    "como limpiar tapa magnetica magslider flowstate biofilm",
    "Cómo Limpiar Tapas Magnéticas y Correderas sin Acumular Moho",
    "Tutorial de desmontaje completo de tapas MagSlider (YETI), FlowState (Stanley) y deslizadores de café para eliminar biofilm oculto bajo los imanes.",
    ["OXO Good Grips Cepillo Ranuras", "YETI MagSlider Lid"],
    ["limpiar tapa magslider yeti", "desmontar tapa stanley quencher", "suciedad bajo iman vaso termico"],
    "Tutorial específico de higiene de tapas deslizantes y magnéticas."
  ),
  info(
    "vasos-termicos-tumblers",
    "hielo-esferico-vs-cubos-grandes-vs-picado-termos",
    "que tipo de hielo dura mas tiempo en termo",
    "Hielo en Bloque vs Cubitos vs Picado: Cuál Dura Más en tu Vaso",
    "Explicación geométrica de la relación superficie-volumen del hielo y cómo elegir moldes cilíndricos de silicona para botellas y tumblers de 40 oz.",
    ["Moldes Hielo Cilindricos Silicona 40 oz", "Stanley Quencher H2.0"],
    ["hielo que menos se derrite", "moldes hielo para stanley", "hielo hueco botella termica"],
    "Guía física práctica sobre tipos de hielo y retención térmica."
  ),
  info(
    "vasos-termicos-tumblers",
    "se-puede-meter-vaso-stanley-yeti-lavavajillas",
    "se puede meter stanley yeti hydro flask lavavajillas",
    "¿Se Pueden Meter Stanley, YETI o Hydro Flask en el Lavavajillas?",
    "Tabla marca por marca de qué modelos toleran lavavajillas, por qué la sal y el calor dañan pinturas mate/metálicas y qué piezas lavar siempre en bandeja superior.",
    ["YETI Rambler Straw Mug", "Stanley Quencher H2.0"],
    ["lavavajillas estropea pintura termo", "stanley apto lavavajillas", "hydro flask lavavajillas vacio"],
    "Consulta recurrente en Google Trends sobre mantenimiento en lavavajillas."
  ),
  info(
    "vasos-termicos-tumblers",
    "como-quitar-pegatinas-adhesivo-botella-powder-coat",
    "como quitar pegatinas stickers termo sin dañar pintura",
    "Cómo Quitar Pegatinas y Restos de Cola sin Dañar tu Botella Mate",
    "Métodos seguros con aceite vegetal, calor suave y alcohol isopropílico para limpiar adhesivos de termos con recubrimiento en polvo sin usar acetona.",
    ["Hydro Flask Wide Mouth", "Stanley Quencher H2.0"],
    ["quitar pegamento acero inoxidable", "limpiar pintura powder coat", "acetona estropea botella termica"],
    "Guía práctica de cuidado estético exterior."
  ),
  info(
    "vasos-termicos-tumblers",
    "taza-termica-escritorio-vs-mug-viaje-estanco",
    "diferencia taza termica escritorio y termo viaje hermético",
    "Taza Térmica de Escritorio vs Mug de Viaje Estanco: Diferencias",
    "Cuándo conviene una tapa antisalpicaduras con apertura fácil en la oficina y cuándo es imprescindible un doble cierre mecánico 100% hermético para mochila.",
    ["Contigo Streeterville", "Contigo West Loop Autoseal"],
    ["vaso antisalpicaduras vs antifugas", "que taza elegir oficina o metro", "mug termico con asa"],
    "Guía de diferenciación conceptual entre dos formatos parecidos."
  ),
  info(
    "vasos-termicos-tumblers",
    "como-enfriar-cafe-con-hielo-iced-coffee-vaso-termico",
    "como preparar iced coffee en vaso termico sin aguarlo",
    "Cómo Preparar Café con Hielo (Iced Coffee) en Tumbler sin Aguarlo",
    "Proporciones de extracción concentrada, orden de leche fría y hielo grande para disfrutar iced latte o cold brew durante 6 horas en la universidad u oficina.",
    ["Stanley Quencher 30 oz", "Simple Modern Trek"],
    ["cafe frio vaso termico", "cold brew en termo acero", "iced latte sin que se ague"],
    "Guía práctica de preparación de bebidas frías de café en tumblers."
  ),

  // =========================================================================
  // CLUSTER 3: termos-cafe-viaje (22 TX + 18 INFO = 40)
  // =========================================================================
  tx(
    "termos-cafe-viaje",
    "top-ranking",
    "mejores-termos-para-cafe-antifugas",
    "mejores termos para cafe antifugas",
    "Mejores Termos para Café Calientes y 100% Antifugas en Amazon",
    "Ranking verificado de los mejores termos y tazas térmicas de viaje para llevar café en mochila sin gotear: Contigo West Loop, Zojirushi, Fellow Carter, Emsa y Kambukka.",
    ["Contigo West Loop Autoseal", "Zojirushi SM-SD", "Fellow Carter Move", "Emsa Travel Mug Classic", "Kambukka Etna"],
    ["mejor vaso termico cafe", "termo cafe no gotea mochila", "taza termica cafe caliente 12 horas"],
    "Ranking comercial pilar de termos y mugs de viaje para café.",
    true,
    "Editorial photograph of two sleek leakproof commuter thermal coffee mugs in matte obsidian black and brushed steel on a warm walnut specialty espresso bar beside rising soft coffee steam"
  ),
  tx(
    "termos-cafe-viaje",
    "top-ranking",
    "mejores-tazas-termicas-interior-ceramico-cafe",
    "mejores tazas termicas interior ceramico cafe",
    "Mejores Tazas Térmicas con Interior Cerámico para Café Puro",
    "Comparativa de vasos térmicos revestidos en cerámica que evitan el sabor metálico y la oxidación del café de especialidad: Fellow Carter, Sttoke, Kyocera y Frank Green.",
    ["Fellow Carter Move Mug", "Fellow Carter Everywhere", "Kyocera Ceramug", "Sttoke Ceramic Cup", "RTIC Ceramic Lined"],
    ["termo cafe interior ceramica", "vaso termico sin sabor metalico", "mejor taza cafe especialidad llevar"],
    "Ranking comercial enfocado en termos con interior cerámico."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "contigo-west-loop-autoseal-analisis-opiniones",
    "contigo west loop autoseal analisis opiniones",
    "Contigo West Loop Autoseal 2.0: Análisis del Termo de Café Nº1",
    "Prueba exhaustiva del Contigo West Loop Autoseal 470 ml: botón de sellado automático, bloqueo en bolso, limpieza de tapa abatible y comparativa con Zojirushi.",
    ["Contigo West Loop Autoseal", "Emsa Travel Mug Classic", "Zojirushi SM-SD"],
    ["contigo west loop opiniones", "tapa autoseal contigo", "termo contigo 470 ml amazon"],
    "Reseña comercial profunda del modelo Contigo West Loop Autoseal.",
    true,
    "Matte gunmetal leakproof insulated travel coffee mug with push-button lid standing on a clean architectural concrete commuter bench beside a leather notebook in crisp morning sunlight"
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "zojirushi-sm-sd-one-touch-analisis-opiniones",
    "zojirushi sm sd one touch analisis opiniones",
    "Zojirushi SM-SD / SM-VA One-Touch: Análisis del Termo Japonés",
    "Análisis a fondo de los termos japoneses Zojirushi SM-SD y SM-VA (360, 480 y 600 ml): solo 205 g, interior SlickSteel, bloqueo seguro y retención térmica récord.",
    ["Zojirushi SM-SD48", "Zojirushi SM-VA48", "Contigo West Loop Autoseal"],
    ["zojirushi opiniones termo cafe", "zojirushi 480 ml amazon", "termo japones cafe caliente"],
    "Análisis comercial individual de los termos de viaje Zojirushi SM-SD/SM-VA.",
    true,
    "Ultra-slim satin black Japanese vacuum insulated coffee flask with precision one-touch flip cap photographed on a bright minimalist oak desk next to a ceramic pour-over dripper"
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "fellow-carter-move-mug-analisis-opiniones",
    "fellow carter move mug analisis opiniones",
    "Fellow Carter Move Mug: Análisis del Vaso Cerámico para Café",
    "Prueba práctica del Fellow Carter Move Mug (355 y 473 ml): interior cerámico True Taste, protector antisalpicaduras, ajuste en coche y por qué enamora a baristas.",
    ["Fellow Carter Move Mug", "Fellow Carter Everywhere", "YETI Rambler HotShot"],
    ["fellow carter move opiniones", "taza termica fellow ceramica", "fellow carter 12 oz 16 oz"],
    "Reseña comercial individual del Fellow Carter Move Mug."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "fellow-carter-everywhere-mug-analisis",
    "fellow carter everywhere mug analisis",
    "Fellow Carter Everywhere Mug: Análisis para Filtros V60 y AeroPress",
    "Revisión del Fellow Carter Everywhere de boca ancha (69 mm): compatibilidad directa con AeroPress y V60, aroma de taza abierta y comparativa frente al Move Mug.",
    ["Fellow Carter Everywhere Mug", "Fellow Carter Move Mug", "Kinto Travel Tumbler"],
    ["fellow carter everywhere vs move", "vaso termico compatible aeropress", "fellow carter v60"],
    "Reseña individual del Fellow Carter Everywhere Mug."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "emsa-travel-mug-classic-analisis-opiniones",
    "emsa travel mug classic analisis opiniones",
    "Emsa Travel Mug Classic (360 / 500 ml): Análisis del Superventas",
    "Análisis del Emsa Travel Mug Classic y Grande: apertura 360° Quick Press, funda de silicona antideslizante, 100% lavavajillas y por qué lidera Amazon España.",
    ["Emsa Travel Mug Classic", "Emsa Travel Mug Grande", "Contigo West Loop"],
    ["emsa travel mug opiniones", "vaso termico emsa 360 ml", "termo cafe emsa amazon espana"],
    "Análisis individual del Emsa Travel Mug Classic."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "kambukka-etna-3-en-1-analisis-opiniones",
    "kambukka etna 3 en 1 analisis opiniones",
    "Kambukka Etna 3-en-1 Snapclean: Análisis de la Tapa Más Higiénica",
    "Prueba de la taza térmica Kambukka Etna (300 y 500 ml): posiciones pulsador/abierto/bloqueado, mecanismo Snapclean extraíble y compatibilidad con cafeteras.",
    ["Kambukka Etna 300 ml", "Kambukka Etna 500 ml", "Contigo West Loop"],
    ["kambukka etna opiniones", "tapa snapclean kambukka", "vaso termico 300 ml nespresso"],
    "Reseña individual de la taza térmica Kambukka Etna."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "stanley-aerolight-transit-mug-analisis",
    "stanley aerolight transit mug analisis",
    "Stanley AeroLight Transit Mug: Análisis del Termo Ultraligero",
    "Evaluación del Stanley AeroLight Transit Mug (350 y 470 ml): acero centrifugado 33% más liviano, 100% antifugas en mochila y retención térmica en trayectos diarios.",
    ["Stanley AeroLight Transit Mug", "Zojirushi SM-SD", "Contigo West Loop"],
    ["stanley aerolight opiniones", "termo stanley ligero cafe", "stanley transit mug 470 ml"],
    "Reseña individual del Stanley AeroLight Transit Mug."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "stanley-trigger-action-travel-mug-analisis",
    "stanley trigger action travel mug analisis",
    "Stanley Classic Trigger-Action Travel Mug: Análisis Completo",
    "Análisis del clásico Stanley Trigger-Action de botón trasero para abrir con una mano al conducir: robustez, limpieza de la válvula y horas reales de calor.",
    ["Stanley Trigger-Action Travel Mug", "Contigo West Loop", "Stanley AeroLight"],
    ["stanley trigger action opiniones", "termo cafe stanley 470 ml", "stanley boton una mano"],
    "Análisis comercial del Stanley Classic Trigger-Action."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "yeti-rambler-travel-mug-stronghold-analisis",
    "yeti rambler travel mug stronghold analisis",
    "YETI Rambler Travel Mug Stronghold: Análisis del Cierre Roscado",
    "Prueba técnica de la taza de viaje YETI Rambler 20/30 oz con tapa roscada Stronghold de doble imán: base para posavasos, asa soldada y sellado antiderrames.",
    ["YETI Rambler Travel Mug Stronghold", "YETI Rambler HotShot", "Stanley AeroLight"],
    ["yeti stronghold lid opiniones", "yeti travel mug 20 oz", "taza cafe yeti coche"],
    "Reseña individual del YETI Rambler Travel Mug Stronghold."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "yeti-rambler-hotshot-cap-bottle-analisis",
    "yeti rambler hotshot cap bottle analisis",
    "YETI Rambler 12 / 18 oz con HotShot Cap: Análisis Café 360°",
    "Evaluación de la botella compacta YETI Rambler con tapón HotShot 360°: 100% estanca en mochila, acero indestructible y limpieza sencilla en dos piezas.",
    ["YETI Rambler HotShot Bottle", "Fellow Carter Move", "Zojirushi SM-SD"],
    ["yeti hotshot cap opiniones", "botella yeti cafe 12 oz 18 oz", "yeti 360 antifugas"],
    "Análisis individual de la YETI Rambler con tapón HotShot."
  ),
  tx(
    "termos-cafe-viaje",
    "single-product",
    "contigo-byron-snapseal-analisis-opiniones",
    "contigo byron snapseal analisis opiniones",
    "Contigo Byron Snapseal (470 / 590 ml): Análisis Económico",
    "Revisión del Contigo Byron con pestaña Snapseal y banda de agarre: diferencias frente al West Loop Autoseal, estanqueidad real y relación calidad-precio.",
    ["Contigo Byron Snapseal", "Contigo West Loop Autoseal", "Emsa Travel Mug"],
    ["contigo byron opiniones", "snapseal vs autoseal contigo", "termo cafe contigo barato"],
    "Reseña individual del Contigo Byron Snapseal."
  ),
  tx(
    "termos-cafe-viaje",
    "product-type",
    "tazas-termicas-caben-bajo-cafetera-espresso-nespresso",
    "tazas termicas caben bajo cafetera espresso nespresso",
    "Tazas Térmicas que Caben Bajo Cafetera Espresso y Nespresso",
    "Selección verificada de vasos térmicos compactos (≤ 14–15,5 cm de altura) para servir tu café directamente desde la cafetera sin ensuciar otra taza.",
    ["Kambukka Etna 300 ml", "Fellow Carter Move 355 ml", "Chilly's Coffee Cup 340 ml", "Hydro Flask Coffee 12 oz"],
    ["vaso termico 300 ml cafetera", "termo bajo nespresso altura", "taza termica pequeña cafe"],
    "Subcategoría específica basada en altura física compatible con cafeteras."
  ),
  tx(
    "termos-cafe-viaje",
    "product-type",
    "termos-cafe-pequenos-bolso-300-350-ml",
    "termos cafe pequenos bolso 300 350 ml",
    "Termos Pequeños para Café (250 a 360 ml) Ideales para Bolso",
    "Los mejores vasos térmicos compactos, ligeros y 100% herméticos para llevar un café solo, cortado o té en el bolso o mochila pequeña sin peso extra.",
    ["Zojirushi SM-SD36", "Kambukka Etna 300 ml", "Emsa Travel Mug 360 ml", "Stanley AeroLight 350 ml"],
    ["termo cafe 300 ml antifugas", "mini termo cafe bolso", "vaso termico pequeño hermético"],
    "Subcategoría de termos compactos de café."
  ),
  tx(
    "termos-cafe-viaje",
    "product-type",
    "vasos-termicos-infusor-te-hoja-suelta",
    "vasos termicos infusor te hoja suelta",
    "Termos y Botellas Térmicas con Infusor de Té Integrado",
    "Comparativa de termos de acero inoxidable y doble cristal con filtro microperforado para infusionar té verde, rooibos o hierbas sin hojas flotando.",
    ["Laken Thermo Infusor", "Samadoyo Termo Te", "Pure Zen Tea Tumbler", "Kambukka Etna + Infusor"],
    ["termo con filtro para te", "botella termica infusiones", "termo te hoja suelta amazon"],
    "Subcategoría comercial para termos con infusor de té."
  ),
  tx(
    "termos-cafe-viaje",
    "product-type",
    "tazas-termicas-electricas-temperatura-controlada",
    "tazas termicas electricas temperatura controlada",
    "Tazas Térmicas Eléctricas Inteligentes con Control de Grados",
    "Análisis de tazas calefactables con batería (Ember Mug 2, Ember Travel Mug, Nextmug) que mantienen tu café exactamente a 58–62 °C durante horas.",
    ["Ember Mug 2", "Ember Travel Mug 2+", "Nextmug Temperature Controlled", "VSITOO S3 Pro"],
    ["taza mantiene cafe caliente electrica", "ember mug 2 opiniones", "taza inteligente temperatura"],
    "Subcategoría de tazas térmicas activas con calefacción controlada."
  ),
  tx(
    "termos-cafe-viaje",
    "brand",
    "mejores-termos-contigo-comparativa-modelos",
    "mejores termos contigo comparativa modelos",
    "Mejores Termos Contigo: Comparativa West Loop, Byron y Luxe",
    "Guía completa de la marca Contigo en Amazon: cómo funciona Autoseal vs Snapseal vs Autospout y qué modelo elegir para café, coche o gimnasio.",
    ["Contigo West Loop", "Contigo Byron", "Contigo Luxe Autoseal", "Contigo Huron", "Contigo Ashland Chill"],
    ["catalogo contigo amazon", "contigo autoseal vs snapseal", "que termo contigo comprar"],
    "Guía comercial de marca para Contigo."
  ),
  tx(
    "termos-cafe-viaje",
    "brand",
    "mejores-termos-zojirushi-comparativa-modelos",
    "mejores termos zojirushi comparativa modelos",
    "Mejores Termos Zojirushi: Comparativa SM-SD, SM-VA y Food Jars",
    "Guía de compra de los termos japoneses Zojirushi en Amazon: tazas de café ultraligeras, termos de comida con válvula y botellas deportivas Tuff.",
    ["Zojirushi SM-SD48", "Zojirushi SM-VA48", "Zojirushi SW-EAE50", "Zojirushi Mr. Bento"],
    ["catalogo zojirushi amazon", "termo japones zojirushi modelos", "zojirushi slicksteel"],
    "Guía comercial completa de la marca Zojirushi."
  ),
  tx(
    "termos-cafe-viaje",
    "vs-comparison",
    "contigo-west-loop-vs-zojirushi-sm-sd",
    "contigo west loop vs zojirushi sm sd",
    "Contigo West Loop vs Zojirushi SM-SD: Duelo Definitivo de Café",
    "Enfrentamos los dos reyes antifugas para café: cuántas horas mantiene caliente cada uno, peso en mochila, limpieza de la tapa y precio en Amazon.",
    ["Contigo West Loop Autoseal", "Zojirushi SM-SD48"],
    ["zojirushi o contigo para cafe", "cual aguanta mas calor contigo o zojirushi"],
    "Comparativa directa Contigo West Loop vs Zojirushi SM-SD."
  ),
  tx(
    "termos-cafe-viaje",
    "vs-comparison",
    "contigo-west-loop-vs-emsa-travel-mug",
    "contigo west loop vs emsa travel mug",
    "Contigo West Loop vs Emsa Travel Mug: ¿Cuál Comprar en Amazon?",
    "Comparativa mano a mano entre los dos superventas europeos de café para llevar: apertura 360° vs botón Autoseal, lavavajillas, agarre y precio.",
    ["Contigo West Loop Autoseal", "Emsa Travel Mug Classic"],
    ["emsa o contigo travel mug", "comparativa emsa vs contigo", "mejor termo cafe 30 euros"],
    "Duelo comercial Contigo West Loop vs Emsa Travel Mug."
  ),
  tx(
    "termos-cafe-viaje",
    "vs-comparison",
    "fellow-carter-move-vs-yeti-rambler-hotshot",
    "fellow carter move vs yeti rambler hotshot",
    "Fellow Carter Move vs YETI HotShot: Sabor Cerámico vs Dureza",
    "¿Priorizas el sabor limpio del interior cerámico de Fellow o la resistencia blindada y lavavajillas de YETI? Comparativa técnica parámetro por parámetro.",
    ["Fellow Carter Move Mug", "YETI Rambler HotShot"],
    ["fellow carter o yeti cafe", "ceramica vs acero cafe termo", "mejor mug cafe especialidad"],
    "Comparativa directa Fellow Carter Move vs YETI Rambler HotShot."
  ),
  // INFO CLUSTER 3 (18)
  info(
    "termos-cafe-viaje",
    "por-que-cafe-cambia-sabor-acido-termo-acero",
    "por que el cafe cambia de sabor en un termo",
    "Por Qué el Café se Vuelve Ácido o Amargo en un Termo de Acero",
    "Química real de los ácidos clorogénicos, oxidación por calor sostenido y aceites rancios atrapados en el metal, más 5 trucos para conservar el aroma.",
    ["Fellow Carter Move Mug", "Zojirushi SM-SD"],
    ["cafe sabe raro en termo", "evitar sabor metalico cafe", "oxidacion cafe caliente termo"],
    "Guía química y sensorial sobre conservación del café."
  ),
  info(
    "termos-cafe-viaje",
    "temperatura-exacta-echar-cafe-en-termo-viaje",
    "temperatura ideal cafe en termo de viaje",
    "A Qué Temperatura Echar el Café en un Termo para No Quemarte",
    "Por qué un termo de alto rendimiento como Zojirushi mantiene el café a > 80 °C durante horas y el rango ideal (62–68 °C) para beberlo con todo su sabor.",
    ["Zojirushi SM-SD48", "Fellow Carter Move"],
    ["termo mantiene demasiado caliente cafe", "grados ideales cafe especialidad", "enfriar cafe antes cerrar termo"],
    "Guía práctica de temperatura óptima de consumo en termos."
  ),
  info(
    "termos-cafe-viaje",
    "interior-ceramico-vs-acero-inoxidable-sabor-cafe",
    "termo interior ceramico vs acero inoxidable cafe",
    "Interior Cerámico vs Acero Inoxidable 18/8: ¿Realmente se Nota?",
    "Comparativa honesta de neutralidad de sabor, retención térmica, resistencia a golpes o cucharas metálicas y limpieza de aceites de café entre ambos revestimientos.",
    ["Fellow Carter Move Mug", "Zojirushi SlickSteel"],
    ["ventajas recubrimiento ceramico termo", "se raya el interior ceramico", "acero electropulido vs ceramica"],
    "Comparativa técnica de materiales interiores para café y té."
  ),
  info(
    "termos-cafe-viaje",
    "altura-taza-termica-cafetera-espresso-nespresso",
    "altura maxima taza termica cafetera nespresso espresso",
    "Qué Altura Debe Tener tu Taza Térmica para Caber Bajo Cafetera",
    "Tabla de alturas libres (en cm) de las cafeteras Nespresso, Dolce Gusto, De'Longhi y superautomáticas más comunes para comprar el mug exacto sin equivocarte.",
    ["Kambukka Etna 300 ml", "Fellow Carter Move 355 ml"],
    ["medida vaso cafetera nespresso", "altura taza cafetera delonghi", "mug compacto cafetera"],
    "Guía técnica de compatibilidad física con cafeteras domésticas."
  ),
  info(
    "termos-cafe-viaje",
    "riesgos-llevar-cafe-con-leche-termo-bacterias",
    "cuanto tiempo dura cafe con leche en termo bacterias",
    "¿Es Seguro Llevar Café con Leche en un Termo? Horas y Riesgos",
    "Microbiología práctica de la zona de peligro (4 °C a 60 °C) con leche de vaca, tiempo máximo seguro en termo y cómo desinfectar proteínas lácteas tras el uso.",
    ["Kambukka Etna Snapclean", "Emsa Travel Mug Classic"],
    ["leche en termo se corta", "bacterias leche tibia termo", "cuantas horas aguanta cortado termo"],
    "Guía de seguridad alimentaria para bebidas lácteas en termos."
  ),
  info(
    "termos-cafe-viaje",
    "llevar-cafe-leche-vegetal-avena-soja-termo",
    "llevar cafe con leche avena soja termo sin que se corte",
    "Cómo Llevar Café con Leche de Avena o Soja en Termo sin Cortarse",
    "Por qué la acidez del café y los > 70 °C coagulan bebidas vegetales no barista, cómo atemperar la mezcla y qué versiones aguantan mejor 4–6 horas.",
    ["Fellow Carter Move Mug", "Kambukka Etna"],
    ["leche avena cortada en termo", "bebida vegetal caliente termo", "cafe con soja en vaso termico"],
    "Guía práctica para consumidores de bebidas vegetales."
  ),
  info(
    "termos-cafe-viaje",
    "por-que-no-cerrar-termo-con-cafe-hirviendo-vapor",
    "por que salta liquido al abrir termo cafe muy caliente",
    "Por Qué Nunca Debes Cerrar Herméticamente Café Recién Hervido",
    "Física de la presión de vapor de agua a 95 °C dentro de tapas con botón (Autoseal / One-Touch) y el hábito de esperar 60 segundos para evitar quemaduras.",
    ["Contigo West Loop Autoseal", "Zojirushi SM-SD"],
    ["presion vapor termo cafe", "termo salpica al apretar boton", "esperar cerrar tapa termo"],
    "Guía de uso seguro para mugs de botón con líquidos hirviendo."
  ),
  info(
    "termos-cafe-viaje",
    "como-quitar-olor-cafe-rancio-termo-acero",
    "como quitar olor sabor cafe viejo termo acero inoxidable",
    "Cómo Quitar el Olor y Sabor a Café Rancio de un Termo de Acero",
    "Protocolo eficaz con bicarbonato de sodio, percarbonato o pastillas limpiadoras para disolver aceites oxidados del café y devolver el sabor neutro al metal.",
    ["Bottle Bright Pastillas Limpiadoras", "OXO Good Grips Set Limpieza"],
    ["eliminar manchas cafe termo", "bicarbonato para limpiar termo cafe", "quitar sabor cafe botella agua"],
    "Tutorial de alta demanda en Google Trends para limpieza de termos de café."
  ),
  info(
    "termos-cafe-viaje",
    "como-infusionar-te-hoja-suelta-termo-sin-amargar",
    "como hacer te en termo sin que amargue sobreextraccion",
    "Cómo Hacer Té en un Termo de Viaje sin que Amargue por Exceso",
    "Temperaturas exactas por tipo de té (verde 75 °C, oolong 85 °C, negro 95 °C), por qué retirar las hojas antes de cerrar el termo y uso de infusores extraíbles.",
    ["Laken Thermo Infusor", "Zojirushi SM-SD"],
    ["te verde amargo en termo", "temperatura agua te en termo", "infusionar hierbas botella termica"],
    "Guía técnica de preparación de té e infusiones en termos."
  ),
  info(
    "termos-cafe-viaje",
    "como-llevar-matcha-frio-caliente-botella-termica",
    "como llevar te matcha en botella termica sin grumos",
    "Cómo Llevar Té Matcha Frío o Caliente en Termo sin Grumos",
    "Por qué el matcha sedimenta y se oxida a > 80 °C, cómo batirlo primero y qué cierres permiten agitar la botella antes de cada sorbo sin salpicar.",
    ["Fellow Carter Move Mug", "Owala FreeSip"],
    ["matcha latte en termo", "temperatura matcha vaso termico", "botella agitar matcha"],
    "Guía de tendencia para llevar té matcha fuera de casa."
  ),
  info(
    "termos-cafe-viaje",
    "por-que-tapa-pierde-75-por-ciento-calor-termo",
    "por donde pierde calor un termo tapa plastico",
    "Por Qué el 75% del Calor de tu Termo se Escapa por la Tapa",
    "Explicación de física térmica: mientras las paredes tienen vacío casi perfecto, el tapón de polímero y los conductos de beber actúan como puente térmico.",
    ["Thermos Stainless King", "Klean Kanteen TKPro"],
    ["como aisla la tapa de un termo", "termo rosca vs boton retencion calor", "perdida termica tapones"],
    "Guía de ingeniería térmica sobre el punto débil de cualquier termo."
  ),
  info(
    "termos-cafe-viaje",
    "como-usar-mismo-termo-para-cafe-y-agua-sin-olor",
    "usar mismo termo para cafe y agua sin que sepa a cafe",
    "¿Se Puede Usar el Mismo Termo para Café y Agua? Cómo Evitar Olor",
    "Por qué el olor se queda en la silicona porosa y no en el acero 18/8, y el método de doble junta o lavado ácido para alternar bebidas sin regusto.",
    ["Juntas Silicona Repuesto Termo", "Fellow Carter Move"],
    ["agua sabe a cafe en botella", "quitar sabor cafe junta silicona", "termo multiusos agua cafe"],
    "Solución práctica a una duda muy frecuente de uso diario."
  ),
  info(
    "termos-cafe-viaje",
    "como-evitar-manchas-cafe-mochila-portatil-doble-bloqueo",
    "como llevar termo cafe mochila con portatil sin fugas",
    "Cómo Llevar Termo de Café Junto al Portátil sin Riesgo de Fugas",
    "Diferencia real entre cierres de rosca, botones con seguro mecánico (Autoseal / One-Touch) y tapas deslizantes, más prueba de inversión de 30 segundos.",
    ["Contigo West Loop Autoseal", "Zojirushi SM-SD"],
    ["termo seguro para mochila ordenador", "doble bloqueo tapa cafe", "prueba estanqueidad termo"],
    "Guía práctica de seguridad para commuters y estudiantes."
  ),
  info(
    "termos-cafe-viaje",
    "que-es-recubrimiento-slicksteel-electropulido-termos",
    "que es slicksteel electropulido acero inoxidable termos",
    "Qué es el Acabado Electropulido (SlickSteel) y Por Qué Repele Olores",
    "Cómo el pulido electroquímico reduce la rugosidad microscópica del acero 18/8, evitando poros donde se adhieren taninos de té y aceites de café.",
    ["Zojirushi SM-SD48", "Zojirushi Food Jar"],
    ["acero electropulido vs normal", "interior antiadherente sin teflon termo", "tecnologia slicksteel zojirushi"],
    "Guía técnica sobre acabados internos de termos premium."
  ),
  info(
    "termos-cafe-viaje",
    "chocolate-caliente-chai-latte-termo-limpieza",
    "llevar chocolate caliente espeso en termo consejos limpieza",
    "Llevar Chocolate Caliente o Chai en Termo: Consejos y Limpieza",
    "Qué boca y tapa elegir para bebidas espesas con cacao y especias sin atascar válvulas Autoseal, y cómo limpiarlo antes de que se seque el azúcar.",
    ["Fellow Carter Everywhere", "Stanley Classic Legendary"],
    ["chocolate a la taza en termo", "bebidas espesas tapa boton", "limpiar cacao termo acero"],
    "Guía práctica de bebidas calientes espesas en termos."
  ),
  info(
    "termos-cafe-viaje",
    "por-que-baristas-prefieren-boca-ancha-aroma-cafe",
    "por que sabe mejor cafe en termo boca ancha retronasal",
    "Por Qué el Café Sabe Mejor en Termos de Boca Ancha (Olfato Retronasal)",
    "Ciencia sensorial: hasta el 80% de la percepción del sabor del café es aroma; por qué beber por un orificio pequeño apaga matices frente a un borde abierto.",
    ["Fellow Carter Everywhere Mug", "Fellow Carter Move Mug"],
    ["aroma cafe taza termica", "borde ancho vaso cafe llevar", "experiencia barista termo"],
    "Artículo divulgativo para entusiastas del café de especialidad."
  ),
  info(
    "termos-cafe-viaje",
    "cepillos-seguros-limpiar-interior-ceramico-sin-rayar",
    "como limpiar termo recubrimiento ceramico sin rayarlo",
    "Cómo Limpiar un Termo con Interior Cerámico sin Rayar el Esmalte",
    "Qué cepillos de silicona suave o esponja usar, por qué evitar estropajos metálicos y cucharillas de acero, y cómo eliminar manchas con bicarbonato.",
    ["Cepillo Silicona Largo Botellas", "Fellow Carter Move Mug"],
    ["cuidar recubrimiento ceramico taza", "rayones interior fellow carter", "limpiar taza ceramica manchas cafe"],
    "Guía de mantenimiento específica para interiores cerámicos."
  ),
  info(
    "termos-cafe-viaje",
    "americano-vs-espresso-en-termo-conservacion-aroma",
    "cafe americano vs filtro en termo cual aguanta mejor",
    "Café de Filtro vs Espresso vs Americano: Cuál Aguanta Mejor en Termo",
    "Cómo influyen los aceites en suspensión y el tueste en la evolución del sabor tras 4 horas en termo, y qué método de extracción se mantiene más limpio.",
    ["Fellow Carter Move Mug", "Zojirushi SM-SD"],
    ["mejor metodo cafe para llevar", "cafe de filtro en termo", "evitar cafe amargo oficina"],
    "Guía especializada sobre métodos de extracción para llevar en termo."
  ),

  // =========================================================================
  // CLUSTER 4: termos-clasicos-montana-mate (21 TX + 19 INFO = 40)
  // =========================================================================
  tx(
    "termos-clasicos-montana-mate",
    "top-ranking",
    "mejores-termos-clasicos-1-litro-montana",
    "mejores termos clasicos 1 litro montana",
    "Mejores Termos Clásicos de 1 Litro para Montaña, Viaje y Obra",
    "Ranking de los mejores termos clásicos de 1 a 1,5 L con taza integrada y 24 h reales de calor: Stanley Classic, Thermos Stainless King, Esbit Majoris y Klean Kanteen TKPro.",
    ["Stanley Classic Legendary 1L", "Thermos Stainless King 1.2L", "Thermos Light & Compact 1L", "Esbit Majoris 1L", "Klean Kanteen TKPro 1L"],
    ["mejor termo 1 litro agua caliente", "termo montaña 24 horas calor", "termo clasico acero inoxidable"],
    "Ranking pilar comercial de termos clásicos de gran retención.",
    true,
    "Heritage hammered dark forest green stainless steel 1-liter classic vacuum flask with steel cup lid resting on a sunlit alpine granite stone beside pine needles in crisp golden morning light"
  ),
  tx(
    "termos-clasicos-montana-mate",
    "top-ranking",
    "mejores-termos-para-mate-pico-cebador-amazon",
    "mejores termos para mate pico cebador amazon",
    "Mejores Termos para Mate con Pico Cebador en Amazon (ES y USA)",
    "Comparativa de los mejores termos materos disponibles en Amazon España y USA: Stanley Mate System, Stanley Classic con tapón cebador, Lumilagro Luminox y Thermos.",
    ["Stanley Mate System", "Stanley Classic Legendary 1L", "Lumilagro Luminox Acero", "Thermos Stainless King", "Balibetov Termo Mate"],
    ["termo para mate amazon espana", "termo pico cebador acero", "mejor termo matero 1 litro"],
    "Ranking pilar comercial dirigido al mercado hispano de yerba mate.",
    true,
    "Classic matte dark green stainless steel vacuum flask pouring a thin precise stream of hot water at 78 degrees into a traditional gourd mate with metal bombilla on a warm rustic wooden picnic table"
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "stanley-classic-legendary-bottle-analisis-opiniones",
    "stanley classic legendary bottle analisis opiniones",
    "Stanley Classic Legendary Bottle (1L / 1.4L): Análisis Real",
    "Prueba técnica del legendario termo Stanley Classic: grosor del acero, prueba real de 24 h de agua caliente, tapón vertedor, asa abatible y comparativa con Thermos.",
    ["Stanley Classic Legendary 1L", "Thermos Stainless King 1.2L", "Klean Kanteen TKPro"],
    ["stanley classic 1 litro opiniones", "stanley verde clasico amazon", "termo stanley 1.4 litros"],
    "Análisis comercial individual del icónico Stanley Classic Legendary Bottle.",
    true,
    "Close-up editorial photograph of a heavy-duty textured forest green classic stainless steel vacuum thermos with side folding handle and poured steaming cup on a sunlit mountain cabin rail"
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "thermos-stainless-king-1-2l-analisis-opiniones",
    "thermos stainless king 1 2l analisis opiniones",
    "Thermos Stainless King 1,2 L: Análisis del Clásico Imbatible",
    "Evaluación completa del termo Thermos Stainless King de 1,2 litros: tecnología Thermax 24 h, peso menor que Stanley Classic, tapón antigoteo y precio en Amazon.",
    ["Thermos Stainless King 1.2L", "Stanley Classic Legendary 1L", "Thermos Light & Compact"],
    ["thermos stainless king opiniones", "termo thermos 1.2 litros", "thermos acero inoxidable amazon"],
    "Reseña comercial individual del Thermos Stainless King 1.2 L."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "stanley-mate-system-analisis-pico-cebador",
    "stanley mate system analisis pico cebador",
    "Stanley Mate System: Análisis del Tapón Cebador de Precisión",
    "Análisis del termo Stanley Mate System (800 ml y 1,2 L): boquilla diseñada para chorro fino continuo sin desenroscar, peso, retención a 78 °C y dónde encontrarlo.",
    ["Stanley Mate System", "Stanley Classic + Tapon Cebador", "Lumilagro Luminox"],
    ["stanley mate system opiniones", "termo stanley matero", "tapon cebador precision stanley"],
    "Reseña individual del Stanley Mate System."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "thermos-light-and-compact-1l-analisis",
    "thermos light and compact 1l analisis",
    "Thermos Light & Compact 1 L: Análisis del Termo Ligero de Ruta",
    "Revisión del Thermos Light & Compact (500 ml y 1 L): solo 530 g vacío, tapón de botón rápido desmontable y 24 h de calor para senderismo y viajes en coche.",
    ["Thermos Light & Compact 1L", "Thermos Ultimate Series MK2", "Esbit Majoris"],
    ["thermos light and compact opiniones", "termo 1 litro ligero senderismo", "thermos fbb 1000"],
    "Reseña individual del Thermos Light & Compact."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "thermos-ultimate-series-mk2-montana-analisis",
    "thermos ultimate series mk2 montana analisis",
    "Thermos Ultimate Series MK2: Análisis de Alpinismo Ultraligero",
    "Análisis del termo técnico de montaña Thermos Ultimate Series (500 y 900 ml): peso récord de 390 g, protectores de silicona para guantes y retención extrema bajo cero.",
    ["Thermos Ultimate Series MK2", "Montbell Alpine Thermo", "Esbit VF1000ML"],
    ["termo alpinismo ligero", "thermos ultimate opiniones", "mejor termo nieve alta montaña"],
    "Análisis comercial del Thermos Ultimate Series MK2."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "klean-kanteen-tkpro-sin-plastico-analisis",
    "klean kanteen tkpro sin plastico analisis",
    "Klean Kanteen TKPro: Análisis del Termo 100% Libre de Plástico",
    "Prueba del termo Klean Kanteen TKPro (500 ml, 750 ml y 1 L): tapón vertedor 360° íntegramente en acero inoxidable y silicona sin una gota de plástico en contacto.",
    ["Klean Kanteen TKPro", "Stanley Classic Legendary", "Thermos Stainless King"],
    ["termo 100 por ciento sin plastico", "klean kanteen tkpro opiniones", "termo ecologico acero puro"],
    "Reseña individual del Klean Kanteen TKPro."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "esbit-majoris-vf1000ml-senderismo-analisis",
    "esbit majoris vf1000ml senderismo analisis",
    "Esbit VF1000ML y Majoris: Análisis de Termos Alemanes de Montaña",
    "Análisis de los termos Esbit (doble tapón incluido, dos vasos integrados y pintura rugosa antideslizante): rendimiento térmico real a precio muy competitivo.",
    ["Esbit VF1000ML", "Esbit Majoris 1L", "Thermos Light & Compact"],
    ["termo esbit opiniones", "esbit 1 litro montaña", "mejor termo senderismo calidad precio"],
    "Reseña individual de los termos Esbit VF1000ML y Majoris."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "yeti-rambler-half-gallon-jug-analisis",
    "yeti rambler half gallon jug analisis",
    "YETI Rambler Half Gallon Jug (1,9 L): Análisis de Gran Capacidad",
    "Revisión de la garrafa térmica YETI Rambler de medio galón y 1 galón: tapa magnética MagCap, asa robusta de acero y hielo intacto 3 días para obra y camping.",
    ["YETI Rambler Half Gallon Jug", "RTIC Half Gallon Jug", "Stanley IceFlow Jug"],
    ["garrafa termica yeti", "yeti half gallon opiniones", "termo 2 litros obra camping"],
    "Reseña individual del YETI Rambler Half Gallon Jug."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "laken-classic-futura-inox-analisis",
    "laken classic futura inox analisis",
    "Laken Classic y Futura Inox: Análisis de Termos Españoles",
    "Evaluación de los termos y botellas de acero 18/8 de la marca española Laken (500 ml, 750 ml y 1 L): ligereza, compatibilidad de fundas y precio en Amazon España.",
    ["Laken Classic Inox", "Laken Futura Thermo", "Chilly's Original"],
    ["termo laken opiniones", "botella laken acero inoxidable", "laken futura 750 ml"],
    "Reseña individual de los termos Laken Classic y Futura."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "single-product",
    "lumilagro-luminox-acero-mate-analisis",
    "lumilagro luminox acero mate analisis",
    "Lumilagro Luminox Acero: Análisis del Termo Matero Tradicional",
    "Análisis del termo de acero Lumilagro Luminox 1 L con pico cebador 360°: rendimiento térmico, peso, relación calidad-precio y disponibilidad en Amazon.",
    ["Lumilagro Luminox Acero", "Stanley Classic 1L", "Balibetov Termo Mate"],
    ["lumilagro acero opiniones", "termo mate economico acero", "lumilagro pico cebador"],
    "Reseña individual del termo matero Lumilagro Luminox Acero."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "product-type",
    "termos-grandes-2-litros-trabajo-camping",
    "termos grandes 2 litros trabajo camping",
    "Termos Grandes de 2 Litros y Medio Galón para Obra y Camping",
    "Comparativa de termos y jarras de 1,9 L a 2 L de acero al vacío para cuadrillas, camping familiar o jornadas de 12 horas al aire libre.",
    ["Stanley Classic 1.9L", "Thermos Stainless King 2L", "YETI Half Gallon Jug", "Iron Flask 64 oz"],
    ["termo 2 litros agua caliente", "termo gigante obra", "botella termica 2 litros amazon"],
    "Subcategoría de termos de gran capacidad (1,9–2 L)."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "product-type",
    "termos-100-sin-plastico-acero-puro",
    "termos 100 sin plastico acero puro",
    "Termos 100% Libres de Plástico (Sin Contacto Plástico en la Tapa)",
    "Selección verificada de termos y botellas donde el líquido toca únicamente acero inoxidable 18/8 y junta de silicona alimentaria: Klean Kanteen, Pura y SIGG.",
    ["Klean Kanteen TKPro", "Klean Kanteen Steel Loop Cap", "Pura Sport Stainless", "SIGG Shield Therm"],
    ["termo sin plastico en tapon", "botella acero cero plastico", "tapa acero inoxidable termo"],
    "Subcategoría orientada a usuarios que evitan todo contacto con plásticos."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "product-type",
    "termos-con-taza-integrada-senderismo-invierno",
    "termos con taza integrada senderismo invierno",
    "Termos con Taza Integrada para Senderismo, Caza y Nieve",
    "Guía de compra de termos clásicos con tapón aislante y vaso exterior (o doble vaso) para compartir café, caldo o infusiones calientes en la cumbre.",
    ["Thermos Light & Compact 1L", "Esbit VF1000ML", "Stanley Classic 1L", "Thermos Stainless King"],
    ["termo con vaso incorporado", "termo excursion montaña", "mejor termo con taza"],
    "Subcategoría de termos con taza integrada para montaña."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "product-type",
    "termos-con-ampolla-de-vidrio-interior",
    "termos con ampolla de vidrio interior",
    "Termos con Ampolla de Vidrio Interior: Máxima Higiene en Casa",
    "Comparativa de jarras térmicas y termos clásicos con interior de cristal al vacío para sobremesa, oficina y café sin ningún contacto metálico.",
    ["Emsa Samba Jarra Termica", "Alfi Gusto Cristal", "Thermos Mondial Vidrio", "Lumilagro Cristal"],
    ["termo interior cristal", "jarra termica cafe mesa", "termo vidrio vs acero"],
    "Subcategoría comercial de termos y jarras con ampolla de vidrio."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "brand",
    "mejores-termos-thermos-comparativa-modelos",
    "mejores termos thermos comparativa modelos",
    "Mejores Termos Thermos: Stainless King, Light & Compact y FUNtainer",
    "Guía completa del catálogo de la marca inventora del termo al vacío: bebidas 1,2 L, food jars con cuchara, Ultimate de montaña y botellas infantiles.",
    ["Thermos Stainless King 1.2L", "Thermos Stainless King Food Jar", "Thermos Light & Compact", "Thermos FUNtainer", "Thermos Icon"],
    ["catalogo marca thermos", "thermos original modelos amazon", "que termo thermos elegir"],
    "Guía comercial completa de la marca Thermos."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "brand",
    "mejores-termos-yeti-rambler-comparativa-modelos",
    "mejores termos yeti rambler comparativa modelos",
    "Mejores Termos y Botellas YETI Rambler: Guía de Toda la Gama",
    "Análisis de toda la línea YETI Rambler en Amazon: botellas Chug, vasos Straw Mug, tazas Stronghold, garrafas Half Gallon, Food Jars y botellas Jr.",
    ["YETI Rambler Chug", "YETI Rambler Straw Mug", "YETI Rambler Stronghold", "YETI Half Gallon Jug", "YETI Rambler Jr"],
    ["catalogo yeti rambler", "modelos yeti amazon espana", "cual yeti elegir"],
    "Guía comercial completa de la marca YETI."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "vs-comparison",
    "stanley-classic-vs-thermos-stainless-king",
    "stanley classic vs thermos stainless king",
    "Stanley Classic vs Thermos Stainless King: Duelo de Termos 1L",
    "Enfrentamiento de dos leyendas: retención real a las 12 y 24 horas, peso vacío, resistencia a golpes, tapón de vertido y diferencia de precio en Amazon.",
    ["Stanley Classic Legendary 1L", "Thermos Stainless King 1.2L"],
    ["stanley o thermos 1 litro", "cual guarda mas calor stanley o thermos"],
    "Comparativa directa Stanley Classic vs Thermos Stainless King."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "vs-comparison",
    "hydro-flask-vs-klean-kanteen-tkwide-tkpro",
    "hydro flask vs klean kanteen comparativa",
    "Hydro Flask vs Klean Kanteen: Aislamiento, Plásticos y Durabilidad",
    "Comparativa entre las dos grandes marcas outdoor sostenibles: recubrimientos Klean Coat vs powder coat, opciones 0% plástico y tapas compatibles.",
    ["Hydro Flask Wide Mouth", "Klean Kanteen TKWide", "Klean Kanteen TKPro"],
    ["klean kanteen o hydro flask", "mejor botella montaña sostenible"],
    "Duelo comercial Hydro Flask vs Klean Kanteen."
  ),
  tx(
    "termos-clasicos-montana-mate",
    "vs-comparison",
    "stanley-classic-vs-adventure-to-go-diferencias",
    "stanley classic vs adventure to go diferencias",
    "Stanley Classic Legendary vs Adventure To-Go: ¿Cuál Elegir?",
    "Diferencias exactas de peso, perfil más delgado para mochila, grosor de acero y horas declaradas entre las dos líneas de termos clásicos de Stanley.",
    ["Stanley Classic Legendary 1L", "Stanley Adventure To-Go 1L"],
    ["stanley adventure to go opiniones", "diferencia stanley classic y adventure"],
    "Comparativa interna entre dos gamas clave de Stanley."
  ),
  // INFO CLUSTER 4 (19)
  info(
    "termos-clasicos-montana-mate",
    "como-funciona-aislamiento-al-vacio-doble-pared",
    "como funciona un termo aislamiento al vacio doble pared",
    "Cómo Funciona un Termo al Vacío (Vaso Dewar): Física Explicada",
    "Cómo bloquea un termo la conducción, la convección y la radiación infrarroja mediante doble pared de acero, vacío interior y capa reflectante de cobre.",
    ["Thermos Stainless King 1.2L", "Stanley Classic Legendary"],
    ["fisica del termo al vacio", "para que sirve baño cobre termo", "vaso dewar como aisla"],
    "Guía educativa pilar sobre la física del aislamiento térmico."
  ),
  info(
    "termos-clasicos-montana-mate",
    "como-precalentar-templar-termo-ganar-horas-calor",
    "como precalentar termo agua hirviendo durar mas caliente",
    "Cómo Precalentar (Templar) un Termo para Ganar Hasta 6 Horas de Calor",
    "Paso a paso del templado térmico previo con agua caliente durante 3–5 minutos para evitar que el acero frío absorba de golpe la energía de tu café o caldo.",
    ["Stanley Classic Legendary", "Thermos Stainless King Food Jar"],
    ["truco para que termo aguante mas caliente", "templar termo antes de usar", "precalentar termo comida"],
    "Tendencia de búsqueda práctica sobre cómo maximizar horas de calor."
  ),
  info(
    "termos-clasicos-montana-mate",
    "por-que-mi-termo-se-calienta-por-fuera-prueba-vacio",
    "por que mi termo se calienta por fuera solucion",
    "Por Qué mi Termo se Calienta por Fuera: Prueba de Pérdida de Vacío",
    "Diagnóstico definitivo en 3 minutos para comprobar si el vacío interno se ha roto tras un golpe o defecto de fábrica y cuándo aplica la garantía de por vida.",
    ["Stanley Classic Legendary", "Thermos Stainless King"],
    ["termo quema por fuera", "se rompio el vacio del termo", "arreglar termo que no calienta"],
    "Consulta urgente muy frecuente sobre fallos de aislamiento térmico."
  ),
  info(
    "termos-clasicos-montana-mate",
    "pierde-eficacia-termo-abollado-caida",
    "pierde vacio un termo abollado por caida",
    "¿Pierde Eficacia un Termo si Sufre una Abolladura en una Caída?",
    "Cuándo una abolladura es solo cosmética y cuándo deforma la pared interior creando un puente térmico que destruye el aislamiento para siempre.",
    ["YETI Rambler Chug", "Bota Protectora Silicona"],
    ["golpe en termo pierde temperatura", "puente termico abolladura acero", "proteger termo de caidas"],
    "Guía técnica sobre resistencia mecánica y puentes térmicos."
  ),
  info(
    "termos-clasicos-montana-mate",
    "como-preparar-agua-mate-termo-75-80-grados",
    "temperatura agua mate en termo 75 80 grados sin hervir",
    "Cómo Preparar y Conservar Agua para Mate a 75–80 °C en el Termo",
    "Cómo calcular la temperatura exacta sin termómetro, cuánto baja al verterla en un termo sin templar y trucos para no quemar ni lavar la yerba mate.",
    ["Stanley Mate System", "Lumilagro Luminox Acero"],
    ["agua para mate sin hervir", "cuantos grados agua mate termo", "curar termo para mate"],
    "Guía práctica muy buscada en Latinoamérica y España."
  ),
  info(
    "termos-clasicos-montana-mate",
    "tipos-pico-cebador-mate-360-media-vuelta-precision",
    "mejor pico cebador para mate 360 vs media vuelta",
    "Pico Cebador de Mate: 360° vs Media Vuelta vs Precisión Stanley",
    "Diferencias prácticas en el control del hilo de agua, facilidad para mantener la montañita de yerba, limpieza y retención térmica de cada tipo de tapón matero.",
    ["Tapon Pico Cebador Compatible Stanley", "Stanley Mate System"],
    ["tapon cebador para stanley", "pico matero no gotea", "como cebar con termo stanley"],
    "Guía comparativa de tapones cebadores para mate."
  ),
  info(
    "termos-clasicos-montana-mate",
    "como-influye-llenado-termo-horas-calor",
    "influye llenar termo hasta arriba para mantener calor",
    "Por Qué un Termo Medio Vacío se Enfría el Doble de Rápido",
    "Explicación física de la masa térmica del líquido frente a la cámara de aire superior y cómo elegir el tamaño justo en lugar de comprar un termo sobredimensionado.",
    ["Thermos Light & Compact 500 ml", "Stanley Classic 1L"],
    ["termo grande medio lleno se enfria", "espacio de aire en termo", "cuanto llenar un termo"],
    "Principio clave de termodinámica aplicada al uso diario."
  ),
  info(
    "termos-clasicos-montana-mate",
    "prueba-casera-termometro-comprobar-termo-nuevo",
    "como probar si un termo nuevo funciona bien termometro",
    "Cómo Probar un Termo Nuevo en Casa con Termómetro en 6 Horas",
    "Protocolo objetivo inspirado en normas EN 12546 para comprobar si tu termo recién comprado en Amazon cumple las horas prometidas o debes devolverlo.",
    ["Thermos Stainless King 1.2L", "Stanley Classic Legendary"],
    ["test comprobar termo nuevo", "norma en 12546 termos", "cuantos grados debe perder termo"],
    "Tutorial de verificación objetiva para compradores."
  ),
  info(
    "termos-clasicos-montana-mate",
    "por-que-suena-cascabel-base-termo-acero",
    "suena algo suelto dentro de la base de mi termo",
    "Por Qué Suena un «Cascabel» Dentro de la Base de tu Termo",
    "Qué es el getter químico absorbente de gases o la soldadura interna entre paredes, cómo comprobar si afectó al vacío y cuándo reclamar garantía.",
    ["Stanley Classic Legendary", "YETI Rambler Chug"],
    ["ruido metalico dentro termo", "bolita suelta pared termo", "getter vacio acero inoxidable"],
    "Resolución de una consulta muy concreta y frecuente."
  ),
  info(
    "termos-clasicos-montana-mate",
    "vida-util-termo-acero-caduca-pierde-vacio-anos",
    "cuantos anos dura un termo de acero pierde vacio solo",
    "Vida Útil de un Termo de Acero: ¿Pierde el Vacío con los Años?",
    "Cuántas décadas dura un buen termo sin golpes, qué piezas sí se desgastan (juntas de silicona y roscas) y cómo alargar su vida más de 15 años.",
    ["Juntas Silicona Repuesto", "Stanley Classic Legendary"],
    ["caducan los termos de acero", "cuando cambiar termo", "mantenimiento termo largo plazo"],
    "Guía de durabilidad y mantenimiento a largo plazo."
  ),
  info(
    "termos-clasicos-montana-mate",
    "se-puede-hervir-agua-fuego-botella-termica-doble-pared",
    "se puede poner botella termica al fuego camping",
    "¿Se Puede Hervir Agua al Fuego en una Botella Térmica? Peligro Real",
    "Por qué calentar una botella de doble pared al vacío sobre hornillo o fogata puede hacerla estallar por sobrepresión, frente a cantimploras monocapa.",
    ["Klean Kanteen Classic Single Wall", "Esbit Majoris"],
    ["botella acero al fuego camping", "explosion termo doble pared", "cantimplora monocapa fuego"],
    "Guía de seguridad crítica para montaña y bushcraft."
  ),
  info(
    "termos-clasicos-montana-mate",
    "termo-ampolla-vidrio-vs-doble-pared-acero-inoxidable",
    "termo ampolla vidrio vs acero inoxidable cual es mejor",
    "Termo de Ampolla de Vidrio vs Acero Inoxidable: Pros y Contras",
    "Comparativa honesta de retención térmica, neutralidad absoluta de sabor, higiene, fragilidad ante golpes y qué formato elegir para casa vs excursiones.",
    ["Emsa Samba Cristal", "Thermos Stainless King 1.2L"],
    ["ventajas termo de cristal", "que conserva mas calor vidrio o acero", "termo vidrio se rompe facil"],
    "Comparativa conceptual entre los dos grandes tipos constructivos."
  ),
  info(
    "termos-clasicos-montana-mate",
    "como-limpiar-termo-ampolla-vidrio-sin-romperlo",
    "como limpiar termo de cristal interior sin romperlo",
    "Cómo Limpiar un Termo con Ampolla de Vidrio sin Choque Térmico",
    "Reglas de temperatura de agua, truco del arroz crudo con agua tibia y bicarbonato, y por qué jamás introducir hielo directo o cepillos metálicos en cristal.",
    ["Emsa Samba Jarra", "Cepillo Suave Esponja"],
    ["choque termico ampolla vidrio", "limpiar termo vidrio manchado", "quitar sarro termo cristal"],
    "Guía práctica de cuidado para termos de ampolla de vidrio."
  ),
  info(
    "termos-clasicos-montana-mate",
    "como-quitar-manchas-taninos-te-yerba-mate-termo",
    "como quitar manchas marrones te mate interior termo",
    "Cómo Quitar Manchas Marrones de Té y Yerba Mate del Termo",
    "Método químico suave con bicarbonato, ácido cítrico o percarbonato para disolver la película oscura de taninos del acero sin rayar el pulido interior.",
    ["Bottle Bright Pastillas", "OXO Good Grips Cepillo"],
    ["interior termo marron manchado", "limpiar taninos acero inoxidable", "acido citrico limpiar termo"],
    "Tutorial de mantenimiento específico para té y mate."
  ),
  info(
    "termos-clasicos-montana-mate",
    "que-llevar-en-termo-montana-invierno-caldo-te-agua",
    "que llevar en termo senderismo invierno caldo te",
    "Qué Llevar en el Termo para Montaña en Invierno: Caldo vs Té",
    "Ventajas fisiológicas del caldo salado caliente (sodio + hidratación) frente a infusiones azucaradas en rutas frías y cómo limpiar grasa del caldo después.",
    ["Thermos Ultimate Series MK2", "Esbit VF1000ML"],
    ["caldo caliente en termo montaña", "bebidas calientes trekking nieve", "hidratacion invierno senderismo"],
    "Guía práctica de nutrición térmica en montaña."
  ),
  info(
    "termos-clasicos-montana-mate",
    "como-mantener-hielo-suelto-en-garrafa-termica-camping",
    "evitar que hielo se pegue en bloque termo camping",
    "Cómo Mantener Cubitos de Hielo Sueltos en un Termo de Camping",
    "Truco de secado superficial del hielo, temperatura del congelador y proporciones de agua para transportar hielo utilizable durante 48 horas en excursiones.",
    ["YETI Rambler Half Gallon Jug", "Stanley Classic 1.9L"],
    ["llevar hielo de acampada", "hielo en termo sin fundirse", "garrafa termica camping verano"],
    "Guía práctica para camping y escapadas de fin de semana."
  ),
  info(
    "termos-clasicos-montana-mate",
    "bano-cobre-interior-termos-triple-capa-como-funciona",
    "que es recubrimiento cobre interior termo triple pared",
    "Qué es el Baño de Cobre Interior en Termos de Triple Capa",
    "Explicación de ingeniería térmica: cómo una fina película de cobre en la cara vacía (sin tocar el agua) refleja la radiación infrarroja mejorando el aislamiento.",
    ["Simple Modern Summit", "Miniland Thermetic"],
    ["termo triple capa cobre", "toca el agua el cobre del termo", "radiacion termica termos"],
    "Artículo técnico educativo sobre termos con recubrimiento de cobre."
  ),
  info(
    "termos-clasicos-montana-mate",
    "como-reparar-fugas-tapa-termo-clasico-goma",
    "mi termo gotea por la tapa como arreglar fuga",
    "Cómo Solucionar Fugas en la Tapa de un Termo sin Tirarlo",
    "Diagnóstico de juntas de silicona torcidas, endurecidas o mal asentadas, verificación de roscas y cómo medir el diámetro exacto para pedir un recambio.",
    ["Juntas Silicona Repuesto Termo", "Tapon Repuesto Stanley Classic"],
    ["termo pierde agua por tapon", "cambiar goma tapa termo", "arreglar rosca termo gotea"],
    "Guía de reparación y aprovechamiento de termos existentes."
  ),
  info(
    "termos-clasicos-montana-mate",
    "como-reciclar-termo-acero-roto-punto-limpio",
    "donde tirar un termo de acero inoxidable viejo reciclar",
    "Dónde Tirar y Cómo Reciclar un Termo de Acero que Perdió el Vacío",
    "Por qué un termo de acero inoxidable NO va al contenedor amarillo de envases, cómo separar la tapa plástica y cómo llevarlo al punto limpio municipal.",
    ["Klean Kanteen TKPro", "24Bottles Clima"],
    ["reciclar botella acero inoxidable", "contenedor tirar termo viejo", "punto limpio termos acero"],
    "Guía informativa sobre reciclaje responsable al fin de la vida útil."
  ),

  // =========================================================================
  // CLUSTER 5: termos-comida-porta-alimentos (21 TX + 19 INFO = 40)
  // =========================================================================
  tx(
    "termos-comida-porta-alimentos",
    "top-ranking",
    "mejores-termos-para-comida-caliente-oficina",
    "mejores termos para comida caliente oficina",
    "Mejores Termos para Comida Caliente de Adultos y Oficina",
    "Ranking de los mejores food jars de acero inoxidable para llevar guisos, sopas y pasta caliente sin microondas: Thermos Stainless King, Stanley, Zojirushi, Laken y Mepal.",
    ["Thermos Stainless King Food Jar", "Stanley Classic Food Jar", "Zojirushi SW-EAE50", "Laken Thermo Food", "Mepal Ellipse Lunch Pot"],
    ["mejor termo comida solida", "termo comida caliente 12 horas", "termo tupper oficina sin microondas"],
    "Ranking comercial pilar de termos para comida sólida de adultos.",
    true,
    "Editorial overhead 45-degree photograph of a brushed stainless wide-mouth thermal food jar open with warm golden lentil stew, folding metal spoon beside it on a bright sunlit office oak desk"
  ),
  tx(
    "termos-comida-porta-alimentos",
    "top-ranking",
    "mejores-fiambreras-termicas-compartimentos-trabajo",
    "mejores fiambreras termicas compartimentos trabajo",
    "Mejores Fiambreras Térmicas y Porta-Alimentos con Compartimentos",
    "Comparativa de termos bento con recipientes interiores separados y bolsas porta-alimentos térmicas para llevar primer y segundo plato sin mezclar sabores.",
    ["Zojirushi Mr. Bento", "Laken Thermo Food 2 Recipientes", "Valira Nomad Bolsa Termica", "Tatay Urban Food", "Mepal Ellipse"],
    ["termo comida varios compartimentos", "fiambrera termica trabajo", "porta alimentos termico valira"],
    "Ranking pilar comercial de fiambreras térmicas y porta-alimentos."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "thermos-stainless-king-food-jar-analisis-opiniones",
    "thermos stainless king food jar analisis opiniones",
    "Thermos Stainless King Food Jar (470 / 710 ml): Análisis Real",
    "Prueba exhaustiva del termo para comida más vendido de Amazon: 9–14 h reales de calor, cuchara plegable de acero en la tapa, boca ancha y rivales directos.",
    ["Thermos Stainless King Food Jar", "Stanley Classic Food Jar", "Zojirushi SW-EAE50"],
    ["thermos food jar 470 ml vs 710 ml", "thermos comida opiniones", "termo comida con cuchara"],
    "Reseña comercial individual del Thermos Stainless King Food Jar.",
    true,
    "Matte midnight blue stainless steel wide-mouth thermal food jar with insulated lid bowl and compact folding stainless spoon resting on a clean linen kitchen table in crisp morning light"
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "stanley-classic-food-jar-spork-analisis",
    "stanley classic food jar spork analisis",
    "Stanley Classic Food Jar + Spork (400 / 700 ml): Análisis",
    "Evaluación del termo de comida Stanley Classic con cuchara-tenedor lateral: hasta 15 h de calor en versión 700 ml, resistencia de obra y estanqueidad.",
    ["Stanley Classic Food Jar", "Thermos Stainless King Food Jar", "YETI Rambler Food Jar"],
    ["stanley food jar opiniones", "termo comida stanley 700 ml", "stanley comida con spork"],
    "Reseña individual del Stanley Classic Food Jar + Spork."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "zojirushi-stainless-food-jar-analisis",
    "zojirushi stainless food jar analisis",
    "Zojirushi SW-EAE / SW-JXE Food Jar: Análisis con Válvula Presión",
    "Prueba del food jar japonés Zojirushi (500 y 750 ml): interior SlickSteel que no retiene olores a guiso, válvula anti-ventosa y peso sorprendentemente bajo.",
    ["Zojirushi SW-EAE50", "Zojirushi SW-JXE75", "Thermos Stainless King Food Jar"],
    ["zojirushi food jar opiniones", "termo comida japones", "termo comida sin efecto ventosa"],
    "Reseña individual del Zojirushi Stainless Food Jar."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "zojirushi-mr-bento-lunch-jar-analisis",
    "zojirushi mr bento lunch jar analisis",
    "Zojirushi Mr. Bento y Ms. Bento: Análisis del Termo Menú Completo",
    "Análisis del icónico porta-alimentos térmico japonés con 4 cuencos internos aptos para microondas, palillos/tenedor y bolsa de transporte para menú completo.",
    ["Zojirushi Mr. Bento", "Zojirushi Ms. Bento", "Laken Thermo Food 1.5L"],
    ["zojirushi mr bento opiniones", "termo comida 3 compartimentos", "bento termico acero inoxidable"],
    "Reseña individual de Zojirushi Mr. Bento y Ms. Bento."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "hydro-flask-insulated-food-jar-analisis",
    "hydro flask insulated food jar analisis",
    "Hydro Flask Insulated Food Jar (591 / 828 ml): Análisis",
    "Revisión del termo para comida Hydro Flask de diseño minimalista: tapa ergonómica de fácil agarre, pintura antideslizante, boca ancha y apto lavavajillas.",
    ["Hydro Flask Insulated Food Jar", "Thermos Stainless King Food Jar", "YETI Rambler Food Jar"],
    ["hydro flask termo comida opiniones", "hydro flask food jar 20 oz 28 oz"],
    "Reseña individual del Hydro Flask Insulated Food Jar."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "yeti-rambler-food-jar-analisis-opiniones",
    "yeti rambler food jar analisis opiniones",
    "YETI Rambler Food Jar (8 / 16 oz): Análisis del Termo Blindado",
    "Evaluación del nuevo YETI Rambler Food Jar con tapa MagVent de dos piezas: acero 18/8 ultragrueso, liberación de presión integrada y retención térmica extrema.",
    ["YETI Rambler Food Jar", "Stanley Classic Food Jar", "Hydro Flask Food Jar"],
    ["yeti food jar opiniones", "termo comida yeti amazon", "yeti rambler 16 oz comida"],
    "Reseña individual del YETI Rambler Food Jar."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "laken-thermo-food-container-analisis",
    "laken thermo food container analisis",
    "Laken Thermo Food Container (1 L / 1,5 L): Análisis con Tuppers",
    "Análisis del termo de sólidos Laken con 2 o 3 recipientes herméticos interiores y funda de neopreno: ideal para llevar comida casera sin mezclar platos.",
    ["Laken Thermo Food Container", "Valira Inoxterm", "Zojirushi Mr. Bento"],
    ["termo comida laken opiniones", "laken porta alimentos 1 litro", "termo con tuppers interiores"],
    "Reseña individual del Laken Thermo Food Container."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "valira-inoxterm-nomad-porta-alimentos-analisis",
    "valira inoxterm nomad porta alimentos analisis",
    "Valira Inoxterm y Bolsa Nomad: Análisis del Clásico Español",
    "Evaluación de los termos de sólidos Inoxterm y bolsas isotérmicas Nomad de Valira fabricadas en España: tuppers PBT herméticos, limpieza y retención térmica.",
    ["Valira Inoxterm", "Valira Nomad Soft", "Tatay Urban Food"],
    ["valira nomad opiniones", "termo comida valira inoxterm", "bolsa termica tupper oficina"],
    "Reseña comercial de Valira Inoxterm y Nomad."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "mepal-ellipse-insulated-lunch-pot-analisis",
    "mepal ellipse insulated lunch pot analisis",
    "Mepal Ellipse Insulated Lunch Pot: Análisis con Tapa Doble",
    "Prueba del Mepal Ellipse térmico (500 ml + compartimento superior seco de 200 ml): perfecto para crema y picatostes o yogur frío y granola crujiente.",
    ["Mepal Ellipse Insulated Lunch Pot", "Thermos Stainless King Food Jar", "Hydro Flask Food Jar"],
    ["mepal lunch pot termico opiniones", "termo sopa con compartimento pan", "mepal ellipse 500 ml"],
    "Reseña individual del Mepal Ellipse Insulated Lunch Pot."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "single-product",
    "stanley-adventure-to-go-food-jar-analisis",
    "stanley adventure to go food jar analisis",
    "Stanley Adventure To-Go Food Jar (530 ml): Análisis Compacto",
    "Análisis del formato moderno y más ligero de Stanley para comida diaria: silueta estrecha para bolso o mochila, 6 horas de calor y cierre 100% estanco.",
    ["Stanley Adventure To-Go Food Jar", "Thermos Stainless King Food Jar", "Mepal Ellipse"],
    ["stanley adventure food jar opiniones", "termo comida compacto stanley"],
    "Reseña individual del Stanley Adventure To-Go Food Jar."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "product-type",
    "termos-para-sopa-pures-boca-ancha-cuchara",
    "termos para sopa pures boca ancha cuchara",
    "Termos para Sopa y Purés de Boca Ancha con Cuchara Integrada",
    "Selección de termos de comida de boca superior a 7,5 cm que permiten comer cómodamente directo del envase sin mancharse y con cuchara plegable incluida.",
    ["Thermos Stainless King 470 ml", "Stanley Classic Food Jar", "Esbit Sculptor Food Jug", "Klean Kanteen Food Canister"],
    ["termo para sopa oficina", "termo boca ancha cuchara", "mejor termo cremas calientes"],
    "Subcategoría específica para sopas, cremas y purés."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "product-type",
    "termos-comida-grandes-1-litro-obra-turnos",
    "termos comida grandes 1 litro obra turnos",
    "Termos de Comida Grandes (750 ml a 1,5 L) para Obra y Turnos",
    "Los mejores termos de comida de ración generosa para trabajadores sin acceso a microondas durante jornadas de 8 a 12 horas en exterior o carretera.",
    ["Thermos Stainless King 710 ml", "Stanley Classic Food Jar 700 ml", "Laken Thermo Food 1.5L", "Zojirushi SW-JXE75"],
    ["termo comida 1 litro racion grande", "termo comida camioneros obra", "termo comida 12 horas calor"],
    "Subcategoría de termos de comida de gran ración."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "product-type",
    "bolsas-isotermicas-porta-alimentos-oficina-tupper",
    "bolsas isotermicas porta alimentos oficina tupper",
    "Bolsas Isotérmicas Porta-Alimentos para Tupper y Oficina",
    "Comparativa de bolsas térmicas compactas con interior PEVA sellado y fiambreras herméticas para llevar comida fría o lista para microondas.",
    ["Valira Nomad", "Tatay Urban Food Casual", "Laken Bolsa Isotermica", "Hydro Flask Lunch Box"],
    ["bolsa termica tupper trabajo", "nevera pequeña comida oficina", "tatay urban food opiniones"],
    "Subcategoría de bolsas isotérmicas porta-alimentos."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "product-type",
    "fiambreras-electricas-portatiles-coche-oficina",
    "fiambreras electricas portatiles coche oficina",
    "Fiambreras Eléctricas Calentadoras (12V/24V/220V) vs Termos",
    "Análisis de tuppers eléctricos con bandeja de acero inoxidable extraíble para calentar comida en 25 minutos en el coche, camión o escritorio.",
    ["Buddew Fiambrera Electrica 80W", "Travelisimo Tupper Electrico", "Nuvita Calienta Comida", "Valira Nomad"],
    ["tupper electrico coche oficina", "fiambrera electrica acero inoxidable", "calentar comida sin microondas"],
    "Subcategoría comercial complementaria de fiambreras eléctricas."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "brand",
    "mejores-termos-laken-comparativa-modelos",
    "mejores termos laken comparativa modelos",
    "Mejores Termos y Botellas Laken: Guía Completa de la Marca",
    "Comparativa de todo el catálogo español Laken en Amazon: botellas Jannu y Classic, termos de sólidos con recipientes internos y gama infantil con neopreno.",
    ["Laken Thermo Food", "Laken Classic Inox", "Laken Jannu", "Laken Infantil Neopreno"],
    ["marca laken opiniones", "catalogo laken amazon espana", "que termo laken comprar"],
    "Guía comercial completa de la marca Laken."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "brand",
    "mejores-termos-porta-alimentos-valira-comparativa",
    "mejores termos porta alimentos valira comparativa",
    "Mejores Porta-Alimentos y Termos Valira: Nomad, Inoxterm y Tuppers",
    "Guía de compra de Valira en Amazon: diferencias entre sus bolsas Nomad, termos de acero Inoxterm y contenedores herméticos PBT fabricados en España.",
    ["Valira Nomad", "Valira Inoxterm", "Valira Contenedor Hermetico PBT"],
    ["valira porta alimentos opiniones", "catalogo valira amazon", "valira vs tatay"],
    "Guía comercial de marca para Valira."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "vs-comparison",
    "thermos-stainless-king-vs-stanley-classic-food-jar",
    "thermos stainless king vs stanley classic food jar",
    "Thermos Stainless King vs Stanley Classic Food Jar: ¿Cuál Elegir?",
    "Comparativa directa entre los dos termos de comida más vendidos de Amazon: horas reales de calor, peso, cuchara incluida, boca y relación calidad-precio.",
    ["Thermos Stainless King Food Jar", "Stanley Classic Food Jar"],
    ["thermos o stanley para comida", "mejor food jar amazon", "comparativa termos solidos"],
    "Comparativa directa Thermos Stainless King Food Jar vs Stanley Classic Food Jar."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "vs-comparison",
    "zojirushi-food-jar-vs-thermos-stainless-king-food-jar",
    "zojirushi food jar vs thermos stainless king food jar",
    "Zojirushi Food Jar vs Thermos Stainless King: Prueba Térmica",
    "Duelo entre la precisión japonesa con interior SlickSteel y válvula de presión frente al clásico Thermos con cuchara plegable y cuenco.",
    ["Zojirushi SW-EAE50", "Thermos Stainless King Food Jar"],
    ["zojirushi o thermos comida", "termo comida que mas aguanta calor"],
    "Comparativa directa Zojirushi Food Jar vs Thermos Stainless King."
  ),
  tx(
    "termos-comida-porta-alimentos",
    "vs-comparison",
    "laken-thermo-food-vs-valira-inoxterm-comida",
    "laken thermo food vs valira inoxterm comida",
    "Laken Thermo Food vs Valira Inoxterm: Duelo de Marcas Españolas",
    "Comparamos dos referentes en España para llevar comida casera al trabajo: tuppers interiores, funda de neopreno, retención térmica y limpieza diaria.",
    ["Laken Thermo Food Container", "Valira Inoxterm"],
    ["laken o valira termo comida", "mejor termo solidos espana"],
    "Duelo comercial Laken Thermo Food vs Valira Inoxterm."
  ),
  // INFO CLUSTER 5 (19)
  info(
    "termos-comida-porta-alimentos",
    "seguridad-alimentaria-horas-comida-caliente-termo",
    "cuantas horas es seguro guardar comida caliente en termo",
    "Seguridad Alimentaria: Cuántas Horas Aguanta la Comida en Termo",
    "Regla de los 60 °C (zona de peligro bacteriano 4–60 °C) según recomendaciones sanitarias para llevar guisos, pollo o sopas sin riesgo de intoxicación.",
    ["Thermos Stainless King Food Jar", "Zojirushi SW-EAE50"],
    ["bacterias comida tibia termo", "temperatura segura comida termo", "appcc comida en termo"],
    "Guía imprescindible de seguridad alimentaria doméstica."
  ),
  info(
    "termos-comida-porta-alimentos",
    "que-comidas-aguantan-mejor-termo-solidos",
    "que comidas llevar en termo para solidos oficina",
    "Qué Comidas Aguantan Mejor en un Termo de Sólidos (y Cuáles No)",
    "Por qué los guisos con caldo, lentejas, cremas y currys conservan calor mucho mejor que filetes a la plancha o fritos, con tabla de retención por alimento.",
    ["Thermos Stainless King 470 ml", "Stanley Classic Food Jar"],
    ["recetas para termo de comida", "alimentos ideales termo solidos", "comida caliente sin microondas"],
    "Guía práctica de selección de platos para termos de comida."
  ),
  info(
    "termos-comida-porta-alimentos",
    "como-evitar-pasta-arroz-pasados-termo-comida",
    "como llevar pasta arroz en termo sin que se pasen",
    "Cómo Llevar Pasta o Arroz en Termo sin que Queden Pasados",
    "Truco de cocción 2 minutos menos (al dente), proporción de aceite o salsa aparte y precalentado justo para comer pasta y arroz en su punto a las 5 horas.",
    ["Mepal Ellipse Insulated Lunch Pot", "Zojirushi Mr. Bento"],
    ["arroz blando en termo comida", "truco pasta al dente termo", "llevar macarrones termo"],
    "Consejo culinario práctico de alta búsqueda."
  ),
  info(
    "termos-comida-porta-alimentos",
    "como-evitar-abrir-tapa-atascada-efecto-ventosa-termo",
    "no puedo abrir tapa termo comida atascada efecto ventosa",
    "Tapa de Termo de Comida Atascada (Efecto Ventosa): Cómo Abrirla",
    "Por qué el vapor al enfriarse crea vacío parcial que sella la rosca con fuerza, 3 trucos seguros para abrirlo sin golpearlo y cómo prevenirlo siempre.",
    ["Zojirushi Food Jar Valvula", "YETI Rambler Food Jar"],
    ["tapa termo comida bloqueada", "efecto vacio termo solidos", "abrir termo atascado sin romper"],
    "Solución urgente a un problema clásico de termos de comida."
  ),
  info(
    "termos-comida-porta-alimentos",
    "como-quitar-olor-sopa-ajo-guiso-termo-comida",
    "como quitar olor a comida ajo guiso de un termo",
    "Cómo Quitar el Olor a Ajo, Cebolla o Guiso de un Termo de Comida",
    "Protocolo de limpieza profunda en tapa, rosca y cuerpo de acero con bicarbonato, vinagre tibio y secado al sol para dejar el food jar totalmente neutro.",
    ["OXO Good Grips Cepillo", "Bottle Bright Pastillas"],
    ["termo comida huele a guiso", "quitar olor goma termo solidos", "desodorizar food jar acero"],
    "Tutorial específico de desodorización de termos de comida."
  ),
  info(
    "termos-comida-porta-alimentos",
    "termo-comida-470-ml-vs-710-ml-raciones-gramos",
    "que tamaño termo comida elegir 470 ml vs 710 ml",
    "Termo de Comida de 470 ml vs 710 ml: Raciones Reales en Gramos",
    "Equivalencia práctica en platos hondos y gramos de guiso, pasta o ensalada para elegir entre formato compacto de oficina o ración completa de adulto.",
    ["Thermos Stainless King 470 ml", "Thermos Stainless King 710 ml"],
    ["cuanta comida cabe en 500 ml", "tamaño termo comida adulto", "470 ml es suficiente almuerzo"],
    "Guía de dimensionamiento de raciones en food jars."
  ),
  info(
    "termos-comida-porta-alimentos",
    "bolsa-isotermica-vs-termo-rigido-almuerzo-trabajo",
    "bolsa isotermica vs termo rigido comida trabajo",
    "Bolsa Isotérmica vs Termo Rígido al Vacío: Cuál Conviene Más",
    "Diferencia física real entre espuma EPE/PEVA (solo frena el cambio 2–3 h) y acero al vacío (mantiene > 60 °C durante 8–12 h), según tengas o no microondas.",
    ["Valira Nomad", "Thermos Stainless King Food Jar"],
    ["cuanto aguanta calor bolsa termica", "necesito termo o bolsa tupper", "diferencia isotermica y termo"],
    "Comparativa conceptual clave para elegir sistema de almuerzo."
  ),
  info(
    "termos-comida-porta-alimentos",
    "como-llevar-gazpacho-ensalada-yogur-frio-termo-verano",
    "llevar gazpacho yogur fruta fria termo comida verano",
    "Cómo Llevar Gazpacho, Yogur o Fruta Fría en Termo en Verano",
    "Técnica de preenfriado con hielo 10 minutos antes de llenar el food jar para mantener recetas frías por debajo de 5 °C durante 10–12 horas a 35 °C.",
    ["Mepal Ellipse Lunch Pot", "Hydro Flask Food Jar"],
    ["termo para gazpacho frio", "llevar yogur frio sin nevera", "comida fria verano oficina"],
    "Guía de uso en frío para termos de comida sólida."
  ),
  info(
    "termos-comida-porta-alimentos",
    "como-llevar-alimentos-crujientes-junto-termo-comida",
    "como llevar comida crujiente en termo sin que se ablande",
    "Truco para Llevar Alimentos Crujientes Acompañando tu Termo",
    "Cómo evitar que el vapor reblandezca picatostes, frutos secos, pan tostado o empanados usando papel absorbente o tapas de doble compartimento seco.",
    ["Mepal Ellipse Insulated Lunch Pot", "Zojirushi Mr. Bento"],
    ["evitar humedad vapor termo comida", "llevar picatostes sopa termo", "compartimento seco lunch pot"],
    "Guía práctica de conservación de texturas."
  ),
  info(
    "termos-comida-porta-alimentos",
    "organizar-menu-semanal-invierno-termo-comida",
    "ideas menu semanal comida caliente en termo oficina",
    "Cómo Organizar un Menú Semanal de Invierno en Termo de Comida",
    "Planificación de 5 platos equilibrados (legumbres, cremas proteicas, guisos, currys y arroces caldosos) optimizados para llegar humeantes a las 14:00 h.",
    ["Thermos Stainless King Food Jar", "Laken Thermo Food"],
    ["que comer caliente sin microondas", "menu tupper termo semanal", "platos faciles termo oficina"],
    "Guía práctica de organización de comidas semanales."
  ),
  info(
    "termos-comida-porta-alimentos",
    "llevar-comida-caliente-turnos-nocturnos-obra-camion",
    "como mantener comida caliente 10 horas obra camion",
    "Cómo Mantener Comida Caliente 10 Horas en Obra, Camión o Turnos",
    "Protocolo combinado de termo ≥ 700 ml precalentado, llenado al 95%, funda de neopreno exterior y transporte vertical lejos del suelo frío.",
    ["Stanley Classic Food Jar 700 ml", "Thermos Stainless King 710 ml"],
    ["termo comida aguanta 10 horas", "trucos calor maximo termo comida", "comida caliente turno noche"],
    "Guía especializada para jornadas largas sin microondas."
  ),
  info(
    "termos-comida-porta-alimentos",
    "cocinar-o-hidratar-avena-cuscus-en-termo-boca-ancha",
    "hacer avena cuscus sopa instantanea en termo comida",
    "Cómo Preparar Avena, Cuscús o Fideos Directamente en un Termo",
    "Aprovecha la retención del vacío (cocción pasiva en termo) para desayunar porridge caliente o comer cuscús hidratado en excursiones o universidad.",
    ["Hydro Flask Food Jar", "Thermos Stainless King 470 ml"],
    ["coccion pasiva en termo", "avena caliente en termo", "cuscus en termo senderismo"],
    "Guía de técnica de cocción pasiva en termos de boca ancha."
  ),
  info(
    "termos-comida-porta-alimentos",
    "por-que-sopas-aguantan-mas-calientes-que-comida-seca",
    "por que sopas aguantan mas calor en termo que comida seca",
    "Por Qué Sopas y Guisos Caldosos Aguantan Más Calientes en Termo",
    "Explicación de calor específico del agua (4,18 J/g°C) y ausencia de bolsas de aire frente a alimentos secos troceados dentro de un food jar.",
    ["Thermos Stainless King Food Jar", "Zojirushi SW-EAE50"],
    ["calor especifico agua termo comida", "truco salsa extra termo comida", "comida seca se enfria en termo"],
    "Explicación física aplicada a comida en termos."
  ),
  info(
    "termos-comida-porta-alimentos",
    "combinar-termo-comida-caliente-bolsa-fria-mochila",
    "llevar termo caliente y comida fria misma bolsa oficina",
    "Cómo Combinar Termo Caliente y Postre Frío en la Misma Bolsa",
    "Por qué un termo al vacío bien sellado casi no irradia calor exterior y cómo colocar acumuladores de frío sin afectar a tu plato principal.",
    ["Valira Nomad Bolsa", "Thermos Stainless King 470 ml"],
    ["juntar termo caliente con acumulador frio", "organizar mochila comida oficina"],
    "Guía práctica de organización de almuerzos mixtos."
  ),
  info(
    "termos-comida-porta-alimentos",
    "como-elegir-cuchara-tenedor-para-termo-comida",
    "cuchara plegable acero o silicona para termo comida",
    "Cuchara Plegable de Acero vs Silicona para Termos: Cuál Conviene",
    "Longitud ideal según la profundidad del food jar (14 a 20 cm) para no mancharte los dedos y por qué evitar acero duro en termos con recubrimiento antiadherente.",
    ["Stanley Classic Food Jar + Spork", "Cubiertos Plegables Silicona/Titanio"],
    ["spork para termo comida", "cuchara larga termo 700 ml", "no rayar termo comida"],
    "Guía práctica sobre cubiertos compatibles con termos."
  ),
  info(
    "termos-comida-porta-alimentos",
    "transporte-helado-en-termo-comida-playa-picnic",
    "como llevar helado en termo sin que se derrita",
    "Cómo Llevar Helado Artesanal en un Termo de Comida sin Derretirse",
    "Truco de enfriado previo del acero con hielo y sal por 5 minutos (sin congelar el termo) para disfrutar helado firme tras 4 horas en la playa o parque.",
    ["Hydro Flask Food Jar 591 ml", "YETI Rambler Food Jar"],
    ["transportar helado sin nevera", "termo mantiene helado congelado", "picnic verano helado termo"],
    "Guía práctica estacional muy buscada en verano."
  ),
  info(
    "termos-comida-porta-alimentos",
    "termo-acero-comida-se-puede-meter-microondas",
    "se puede meter termo comida acero en microondas",
    "¿Se Puede Meter un Termo de Comida o sus Tuppers al Microondas?",
    "Regla estricta sobre acero inoxidable en microondas (arcos eléctricos), y qué recipientes interiores de polipropileno (#5) o PBT sí son aptos retirando la tapa.",
    ["Zojirushi Mr. Bento", "Laken Thermo Food Container"],
    ["tuppers interiores termo microondas", "peligro acero microondas", "calentar comida termo"],
    "Guía de seguridad de electrodomésticos y materiales."
  ),
  info(
    "termos-comida-porta-alimentos",
    "diametro-boca-termo-comida-facilidad-limpieza",
    "diametro boca termo comida facil limpiar comer",
    "Diámetro de Boca en Termos de Comida: De 6,5 cm a 9,5 cm",
    "Cómo afecta la anchura de la abertura a la pérdida térmica, la comodidad para comer directo con cuchara y la posibilidad de introducir la mano para fregar.",
    ["Thermos Stainless King Food Jar", "Hydro Flask Food Jar"],
    ["boca ancha termo solidos centimetros", "limpiar fondo termo comida"],
    "Guía técnica sobre ergonomía de boca en food jars."
  ),
  info(
    "termos-comida-porta-alimentos",
    "error-calentar-comida-tibia-antes-meter-termo",
    "a que temperatura meter comida en termo para que aguante",
    "El Error de Meter Comida Tibia en el Termo (Temperatura Mínima)",
    "Por qué un termo no calienta sino que conserva la energía inicial: debes envasar guisos y sopas a 90–98 °C recién retirados del fuego para superar 65 °C al mediodía.",
    ["Thermos Stainless King 470 ml", "Stanley Classic Food Jar"],
    ["por que se enfria comida en termo", "hervir comida antes de termo", "temperatura llenado food jar"],
    "Guía correctiva del error más común al estrenar un termo de comida."
  ),

  // =========================================================================
  // CLUSTER 6: termos-infantiles-bebes (21 TX + 19 INFO = 40)
  // =========================================================================
  tx(
    "termos-infantiles-bebes",
    "top-ranking",
    "mejores-botellas-termicas-infantiles-colegio",
    "mejores botellas termicas infantiles colegio",
    "Mejores Botellas Térmicas Infantiles para el Colegio (Sin Fugas)",
    "Ranking de las mejores botellas de acero inoxidable para mochila escolar: Thermos FUNtainer, Owala Kids FreeSip, YETI Rambler Jr, Hydro Flask Kids y Laken.",
    ["Thermos FUNtainer 355 ml", "Owala Kids FreeSip", "YETI Rambler Jr 12 oz", "Hydro Flask Kids", "Laken Infantil Inox"],
    ["botella termica colegio niños", "botella agua escolar antifugas", "mejor botella acero niños 350 ml"],
    "Ranking pilar comercial de botellas térmicas escolares para niños.",
    true,
    "Overhead bright editorial photograph of two compact colorful kids stainless steel insulated water bottles with silicone flip straws beside a tidy school lunch box and fresh apple slices on a sunlit wooden table"
  ),
  tx(
    "termos-infantiles-bebes",
    "top-ranking",
    "mejores-termos-papillas-biberon-bebe",
    "mejores termos papillas biberon bebe",
    "Mejores Termos para Papillas y Agua de Biberón de Bebé en Amazon",
    "Comparativa de los termos más seguros y fiables para paseos y viajes con bebé: Miniland Thermetic, Miniland Thermos Deluxe, Suavinex, Chicco Step Up y Pura Kiki.",
    ["Miniland Thermetic 600 ml", "Miniland Thermos Deluxe 500 ml", "Suavinex Termo Liquidos", "Chicco Step Up Inox", "Pura Kiki Inox"],
    ["mejor termo comida bebe", "termo agua caliente biberon 24h", "termo papillas 12 horas calor"],
    "Ranking pilar comercial para puericultura, papillas y agua de fórmula.",
    true,
    "Warm bright nursery kitchen counter scene featuring a soft pastel matte stainless steel baby food thermos with protective neoprene sleeve alongside a clean baby bottle and ceramic spoon in soft morning light"
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "thermos-funtainer-botella-infantil-analisis",
    "thermos funtainer botella infantil analisis",
    "Thermos FUNtainer 355 ml: Análisis de la Botella Escolar Nº1",
    "Prueba práctica de la Thermos FUNtainer de acero inoxidable con botón higiénico y pajita oculta: resistencia a caídas en patio, repuestos de boquilla y precio.",
    ["Thermos FUNtainer 355 ml", "Owala Kids FreeSip", "YETI Rambler Jr"],
    ["thermos funtainer opiniones", "botella funtainer 355 ml", "repuesto pajita thermos funtainer"],
    "Reseña comercial individual de la botella Thermos FUNtainer."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "thermos-funtainer-food-jar-infantil-analisis",
    "thermos funtainer food jar infantil analisis",
    "Thermos FUNtainer Food Jar (290 / 470 ml): Análisis Comedor Escolar",
    "Análisis del termo de comida infantil Thermos FUNtainer con cuchara plegable: facilidad de apertura por manos pequeñas, 5–7 h de calor y limpieza diaria.",
    ["Thermos FUNtainer Food Jar 290 ml", "Skip Hop Zoo Food Jar", "Miniland Silky Food"],
    ["thermos funtainer comida opiniones", "termo comida colegio niños", "food jar infantil 290 ml"],
    "Reseña individual del Thermos FUNtainer Food Jar."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "miniland-thermos-deluxe-liquidos-bebe-analisis",
    "miniland thermos deluxe liquidos bebe analisis",
    "Miniland Thermos Deluxe 500 ml: Análisis para Agua de Biberón",
    "Evaluación del termo de líquidos Miniland Deluxe (triple capa de cobre y válvula pulsador antigoteo): retención real de 24 horas y funda de transporte.",
    ["Miniland Thermos Deluxe 500 ml", "Suavinex Termo Liquidos", "Jané Termo Liquidos"],
    ["miniland thermos deluxe opiniones", "termo agua biberon miniland 500 ml", "miniland 24 horas calor"],
    "Reseña individual del Miniland Thermos Deluxe."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "miniland-thermetic-papillas-bebe-analisis",
    "miniland thermetic papillas bebe analisis",
    "Miniland Thermetic / Silky Food (600 ml): Análisis para Papillas",
    "Análisis del termo de sólidos Miniland con dos recipientes herméticos interiores y funda de neopreno: comodidad para dar puré y fruta sin mezclar temperaturas.",
    ["Miniland Thermetic 600 ml", "Suavinex Termo Papillas", "Chicco Step Up"],
    ["miniland thermetic opiniones", "termo papillas dos recipientes", "miniland silky food thermos"],
    "Reseña individual del Miniland Thermetic para papillas."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "owala-kids-freesip-acero-analisis",
    "owala kids freesip acero analisis",
    "Owala Kids FreeSip (470 ml): Análisis de la Botella Escolar Viral",
    "Prueba de la Owala Kids FreeSip de acero inoxidable: doble boquilla con bloqueo a prueba de mochilas, fácil limpieza y durabilidad para Primaria.",
    ["Owala Kids FreeSip 16 oz", "Thermos FUNtainer 355 ml", "YETI Rambler Jr"],
    ["owala kids opiniones", "owala freesip niños 16 oz", "botella escolar owala"],
    "Reseña individual de la Owala Kids FreeSip."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "yeti-rambler-jr-12-oz-kids-analisis",
    "yeti rambler jr 12 oz kids analisis",
    "YETI Rambler Jr 12 oz: Análisis de la Botella Infantil Indestructible",
    "Evaluación de la botella infantil YETI Rambler Jr (355 ml): acero grueso anti-abolladuras, tapa con pajita abatible, apta lavavajillas y peso real para niños.",
    ["YETI Rambler Jr 12 oz", "Hydro Flask Kids 12 oz", "Thermos FUNtainer"],
    ["yeti rambler jr opiniones", "botella yeti niños", "yeti infantil amazon"],
    "Reseña individual de la YETI Rambler Jr."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "hydro-flask-kids-wide-mouth-analisis",
    "hydro flask kids wide mouth analisis",
    "Hydro Flask Kids Wide Mouth (355 / 591 ml): Análisis con Bota",
    "Análisis de la Hydro Flask infantil con bota protectora de silicona incluida y tapa Straw Lid: retención 24 h en verano y comodidad para niños de 4 a 10 años.",
    ["Hydro Flask Kids Wide Mouth", "YETI Rambler Jr", "Owala Kids FreeSip"],
    ["hydro flask niños opiniones", "hydro flask 12 oz infantil", "botella escolar bota silicona"],
    "Reseña individual de la Hydro Flask Kids."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "suavinex-termo-liquidos-papillas-analisis",
    "suavinex termo liquidos papillas analisis",
    "Suavinex Termo Líquidos y Papillas Inox: Análisis Completo",
    "Prueba de los termos Suavinex Hygge y Wonderland de acero 18/8: cierre por pulsación para agua de biberón, boca ancha en papillas y retención real de horas.",
    ["Suavinex Termo Liquidos 500 ml", "Suavinex Termo Papillas 400 ml", "Miniland Thermos"],
    ["suavinex termo opiniones", "termo suavinex aguanta calor", "suavinex papillas acero"],
    "Reseña comercial de los termos Suavinex."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "skip-hop-zoo-botella-termica-acero-analisis",
    "skip hop zoo botella termica acero analisis",
    "Skip Hop Zoo Botella Térmica Acero (350 ml): Análisis Guardería",
    "Análisis de la botella infantil Skip Hop Zoo de acero con funda de silicona antideslizante, correa de velcro y pajita de silicona para niños de 1 a 5 años.",
    ["Skip Hop Zoo Acero 350 ml", "Thermos FUNtainer", "b.box Insulated Bottle"],
    ["skip hop botella acero opiniones", "botella guarderia acero pajita", "skip hop zoo termica"],
    "Reseña individual de la Skip Hop Zoo térmica."
  ),
  tx(
    "termos-infantiles-bebes",
    "single-product",
    "bbox-insulated-drink-bottle-escolar-analisis",
    "bbox insulated drink bottle escolar analisis",
    "b.box Insulated Drink Bottle (350 / 500 ml): Análisis Escolar",
    "Revisión de la botella térmica b.box con asa integrada y botón de apertura suave: boquilla de silicona con válvula antiderrame y 15 h de agua fresca.",
    ["b.box Insulated Drink Bottle", "Thermos FUNtainer", "Owala Kids FreeSip"],
    ["bbox botella termica opiniones", "botella escolar bbox acero", "bbox 350 ml 500 ml"],
    "Reseña individual de la botella térmica b.box."
  ),
  tx(
    "termos-infantiles-bebes",
    "product-type",
    "botellas-termicas-guarderia-1-3-anos-silicona",
    "botellas termicas guarderia 1 3 anos silicona",
    "Botellas Térmicas para Guardería (1 a 3 Años) con Boquilla Blanda",
    "Selección de vasos y botellas de acero ultraligeras (250–350 ml) con asas o pajita de silicona suave aptas para bebés que inician la escuela infantil.",
    ["Pura Kiki Straw 325 ml", "Skip Hop Zoo Acero", "b.box Insulated 350 ml", "Laken Infantil 350 ml"],
    ["botella acero bebe 1 año", "vaso termico guarderia sin fugas", "botella ligera bebe"],
    "Subcategoría específica para niños de 1 a 3 años en guardería."
  ),
  tx(
    "termos-infantiles-bebes",
    "product-type",
    "termos-agua-caliente-leche-formula-biberon",
    "termos agua caliente leche formula biberon",
    "Termos para Preparar Leche de Fórmula y Biberones Fuera de Casa",
    "Los mejores termos de 350 a 500 ml con tapón vertedor limpio y retención de 12–24 h para llevar agua a temperatura exacta al parque, coche o avión.",
    ["Miniland Thermos Deluxe 500 ml", "Suavinex Termo Liquidos", "Thermos Light & Compact 500 ml", "Chicco Step Up"],
    ["termo agua biberon noche", "termo formula bebe viajes", "termo 500 ml agua caliente bebe"],
    "Subcategoría específica para preparación de leche de fórmula."
  ),
  tx(
    "termos-infantiles-bebes",
    "product-type",
    "botellas-termicas-ninos-sin-pajita-boquilla-libre",
    "botellas termicas ninos sin pajita boquilla libre",
    "Botellas Térmicas Infantiles sin Pajita (Más Fáciles de Limpiar)",
    "Comparativa de botellas escolares de acero con boquilla directa o tapón deportivo sin tubos internos donde se acumule moho, ideales para Primaria.",
    ["CamelBak Chute Mag Kids", "Klean Kanteen Kid Classic", "Laken Summit / Classic", "Owala FreeSip Kids"],
    ["botella colegio sin pajita acero", "botella infantil facil limpiar", "termo niños boquilla directa"],
    "Subcategoría enfocada en botellas escolares sin pajita interna."
  ),
  tx(
    "termos-infantiles-bebes",
    "product-type",
    "termos-comida-infantil-excursiones-colegio",
    "termos comida infantil excursiones colegio",
    "Termos de Comida para Niños (290 a 400 ml) para Excursiones",
    "Selección de mini food jars de apertura sencilla que los niños de Primaria pueden desenroscar solos en excursiones escolares sin ayuda.",
    ["Thermos FUNtainer Food Jar 290 ml", "Skip Hop Zoo Food Jar", "Laken Infantil Solidos 350 ml", "b.box Insulated Food Jar"],
    ["termo comida pequeño niños", "termo macarrones colegio", "food jar facil abrir niños"],
    "Subcategoría de termos de comida tamaño infantil."
  ),
  tx(
    "termos-infantiles-bebes",
    "brand",
    "mejores-termos-miniland-bebe-comparativa",
    "mejores termos miniland bebe comparativa",
    "Mejores Termos Miniland para Bebé: Deluxe, Silky y Thermetic",
    "Guía completa de la gama Miniland Baby en Amazon: diferencias entre termos de líquidos 350/500 ml, termos de papillas con tuppers y bolsas isotérmicas.",
    ["Miniland Thermos Deluxe", "Miniland Thermetic 600 ml", "Miniland Silky Food", "Miniland Terra"],
    ["catalogo miniland termos bebe", "miniland deluxe vs silky", "que termo miniland comprar"],
    "Guía comercial completa de la marca Miniland."
  ),
  tx(
    "termos-infantiles-bebes",
    "brand",
    "mejores-botellas-camelbak-comparativa-modelos",
    "mejores botellas camelbak comparativa modelos",
    "Mejores Botellas CamelBak: Chute Mag, Eddy+, Podium y Kids",
    "Guía de compra de la gama térmica de CamelBak en Amazon: boquilla de mordida Eddy+, tapón magnético Chute Mag, ciclismo Podium Steel y línea infantil.",
    ["CamelBak Chute Mag Vacuum", "CamelBak Eddy+ Vacuum", "CamelBak Podium Steel", "CamelBak Eddy+ Kids"],
    ["catalogo camelbak acero", "camelbak eddy vs chute mag", "que camelbak comprar"],
    "Guía comercial completa de la marca CamelBak."
  ),
  tx(
    "termos-infantiles-bebes",
    "vs-comparison",
    "miniland-thermetic-vs-suavinex-termo-papillas",
    "miniland thermetic vs suavinex termo papillas",
    "Miniland Thermetic vs Suavinex: Mejor Termo para Papillas de Bebé",
    "Comparativa directa para padres: horas reales de calor en purés, ventaja de los 2 recipientes interiores de Miniland frente a la ligereza de Suavinex.",
    ["Miniland Thermetic 600 ml", "Suavinex Termo Papillas"],
    ["miniland o suavinex termo bebe", "mejor termo papillas amazon espana"],
    "Duelo comercial Miniland vs Suavinex para bebés."
  ),
  tx(
    "termos-infantiles-bebes",
    "vs-comparison",
    "thermos-funtainer-vs-owala-kids-freesip",
    "thermos funtainer vs owala kids freesip",
    "Thermos FUNtainer vs Owala Kids FreeSip: Mejor Botella Escolar",
    "Enfrentamos las dos botellas térmicas escolares más vendidas: facilidad de apertura por niños pequeños, hermeticidad en mochila, capacidad y precio.",
    ["Thermos FUNtainer 355 ml", "Owala Kids FreeSip 16 oz"],
    ["owala kids o thermos funtainer", "mejor botella colegio acero"],
    "Comparativa directa Thermos FUNtainer vs Owala Kids FreeSip."
  ),
  tx(
    "termos-infantiles-bebes",
    "vs-comparison",
    "camelbak-eddy-kids-vs-yeti-rambler-jr",
    "camelbak eddy kids vs yeti rambler jr",
    "CamelBak Eddy+ Kids vs YETI Rambler Jr: Válvula vs Resistencia",
    "Comparativa cara a cara entre la válvula antimordida de CamelBak y la construcción blindada de YETI Rambler Jr para niños muy activos.",
    ["CamelBak Eddy+ Kids Vacuum", "YETI Rambler Jr 12 oz"],
    ["yeti jr o camelbak kids", "botella niños resistente golpes"],
    "Comparativa directa CamelBak Eddy+ Kids vs YETI Rambler Jr."
  ),
  // INFO CLUSTER 6 (19)
  info(
    "termos-infantiles-bebes",
    "como-llevar-agua-caliente-termo-biberon-formula-oms",
    "como preparar biberon fuera de casa con termo agua caliente",
    "Cómo Llevar Agua en Termo para Biberones de Fórmula (Método OMS)",
    "Guía pediátrica segura: llevar el agua caliente a ≥ 70 °C en el termo y la leche en polvo seca en dosificador aparte para reconstituir al instante sin bacterias.",
    ["Miniland Thermos Deluxe 500 ml", "Dosificador Leche Polvo Bebé"],
    ["agua 70 grados biberon termo", "preparar leche formula en la calle", "termo biberon noche"],
    "Guía práctica de puericultura con altísima búsqueda recurrente."
  ),
  info(
    "termos-infantiles-bebes",
    "biberon-preparado-portabiberon-vs-agua-en-termo",
    "llevar biberon hecho o agua caliente en termo bebe",
    "¿Biberón Ya Preparado en Portabiberón o Agua Caliente en Termo?",
    "Por qué los pediatras desaconsejan mantener leche de fórmula ya mezclada tibia más de 2 horas y por qué el termo de agua + dosificador es más seguro.",
    ["Miniland Thermos Deluxe 500 ml", "Suavinex Termo Liquidos"],
    ["cuanto dura biberon hecho en termo", "riesgo cronobacter leche formula", "portabiberon termico uso seguro"],
    "Guía de seguridad alimentaria para padres primerizos."
  ),
  info(
    "termos-infantiles-bebes",
    "conservar-pures-papillas-bebe-termo-sin-bacterias",
    "cuantas horas dura pure bebe en termo de comida",
    "Cómo Conservar Purés y Papillas de Bebé en Termo con Seguridad",
    "Temperaturas críticas de envasado, horas máximas seguras para purés con carne/pescado o fruta fresca y trucos para no quemar la boca del bebé al servir.",
    ["Miniland Thermetic 600 ml", "Suavinex Termo Papillas"],
    ["cuanto aguanta papilla en termo", "pure bebe en termo viaje", "termo comida bebe verano"],
    "Guía de conservación segura de alimentación complementaria."
  ),
  info(
    "termos-infantiles-bebes",
    "tamano-peso-botella-termica-ninos-segun-edad",
    "que tamaño botella agua llevar colegio segun edad",
    "Qué Capacidad y Peso de Botella Elegir para Niños Según su Edad",
    "Tabla por tramos (Guardería 1–3 años: 300 ml; Infantil 3–5 años: 350 ml; Primaria 6–9 años: 450–500 ml; 10+ años: 600 ml) para cuidar su espalda.",
    ["Thermos FUNtainer 355 ml", "Owala Kids FreeSip 470 ml"],
    ["capacidad botella escolar infantil", "peso mochila botella colegio", "cuantos ml bebe niño colegio"],
    "Guía práctica por edades para familias."
  ),
  info(
    "termos-infantiles-bebes",
    "pajita-vs-boquilla-deportiva-vs-rosca-ninos-colegio",
    "botella colegio pajita o boquilla cual derrama menos",
    "Pajita vs Boquilla vs Rosca para Niños: Seguridad y Mordida",
    "Qué cierre resulta más autónomo a los 3 años, cuál evita charcos dentro de la mochila con libros y qué recomiendan odontopediatras sobre válvulas de mordida.",
    ["Thermos FUNtainer 355 ml", "b.box Insulated Bottle"],
    ["mejor boquilla botella niños", "pajita silicona dientes niños", "cierre infantil mochila colegio"],
    "Comparativa educativa de boquillas infantiles."
  ),
  info(
    "termos-infantiles-bebes",
    "como-esterilizar-termo-bebe-sin-deformar-juntas",
    "como esterilizar termo bebe acero inoxidable juntas",
    "Cómo Esterilizar un Termo de Bebé sin Dañar el Vacío ni las Gomas",
    "Por qué evitar esterilizadores de microondas con acero inoxidable y cómo desinfectar de forma segura cuerpo y siliconas con agua hervida y vapor controlado.",
    ["Miniland Thermos Deluxe", "Pura Kiki Inox"],
    ["hervir termo acero bebe", "esterilizar gomas silicona termo", "desinfectar termo papillas"],
    "Tutorial seguro de esterilización en puericultura."
  ),
  info(
    "termos-infantiles-bebes",
    "como-etiquetar-marcar-botella-termica-colegio",
    "como poner nombre botella termica colegio sin que se borre",
    "Cómo Marcar el Nombre en Botellas Térmicas Escolares sin Borrarse",
    "Comparativa de etiquetas de vinilo laminado impermeables, bandas de silicona grabadas y rotuladores permanentes que resisten lavados diarios y roces.",
    ["Bandas Silicona Nombre Botellas", "Etiquetas Impermeables Escolares"],
    ["pegatinas nombre botella acero", "marcar termo guarderia", "etiquetas resistentes agua botellas"],
    "Guía práctica muy consultada en la vuelta al cole."
  ),
  info(
    "termos-infantiles-bebes",
    "desgaste-pajitas-mordidas-ninos-cuando-cambiar",
    "niño muerde pajita silicona botella cuando cambiarla",
    "Pajitas Mordidas por Niños: Riesgos de Desprendimiento y Recambio",
    "Cómo revisar microgrietas en válvulas de silicona cada semana, evitar riesgo de atragantamiento y dónde comprar packs de boquillas de repuesto compatibles.",
    ["Repuesto Boquillas Thermos FUNtainer", "Repuesto Pajitas b.box"],
    ["boquilla rota botella infantil", "cambiar pajita silicona niños", "seguridad valvulas mordida"],
    "Guía de seguridad infantil y mantenimiento preventivo."
  ),
  info(
    "termos-infantiles-bebes",
    "transportar-leche-materna-en-termo-frio-seguridad",
    "como transportar leche materna en termo frio temperatura",
    "Cómo Transportar Leche Materna Extraída en Termo Frío (≤ 4 °C)",
    "Protocolo seguro de cadena de frío con bolsas de gel o hielo en termos de boca ancha para llevar leche materna del trabajo a casa o en viajes largos.",
    ["Hydro Flask Food Jar", "Thermos Stainless King"],
    ["conservar leche materna termo", "cadena frio leche materna trabajo", "termo frio lactancia"],
    "Guía de salud y lactancia con alta intención práctica."
  ),
  info(
    "termos-infantiles-bebes",
    "normas-guarderias-colegios-botellas-reutilizables",
    "requisitos botellas agua guarderia colegio infantil",
    "Qué Suelen Pedir Guarderías y Colegios en la Botella de Agua",
    "Checklist de normas habituales: prohibición de cristal, apertura autónoma sin ayuda adulta, cierre antigoteo, ausencia de piezas pequeñas sueltas y marcado.",
    ["Skip Hop Zoo Acero", "Thermos FUNtainer 355 ml"],
    ["botella permitida escuela infantil", "lista material colegio botella agua", "botella acero guarderia"],
    "Guía práctica orientada a padres en inicio de curso."
  ),
  info(
    "termos-infantiles-bebes",
    "ensenar-ninos-abrir-cerrar-botella-termica-sin-derrames",
    "como enseñar niño cerrar botella termica sin pellizcos",
    "Cómo Enseñar a Niños Pequeños a Abrir y Bloquear su Botella",
    "Ejercicios de psicomotricidad fina para botones de presión y cierres abatibles, evitando pellizcos en los dedos y mochilas empapadas.",
    ["b.box Insulated Drink Bottle", "Thermos FUNtainer"],
    ["botella facil abrir 3 años", "niño no sabe cerrar botella", "cierre seguro infantil"],
    "Guía práctica para familias con niños pequeños."
  ),
  info(
    "termos-infantiles-bebes",
    "termo-leche-nocturna-bebe-como-dejar-agua-lista",
    "como usar termo para tomas nocturnas biberon bebe",
    "Truco del Termo en la Mesilla para Preparar Biberones de Noche",
    "Cómo dejar agua a ~45 °C o combinar termo caliente + agua templada para preparar una toma nocturna en 20 segundos sin bajar a la cocina.",
    ["Miniland Thermos Deluxe 500 ml", "Thermos Light & Compact 500 ml"],
    ["biberon nocturno rapido termo", "temperatura agua termo noche bebe", "truco tomas madrugada"],
    "Guía práctica muy buscada por padres de recién nacidos."
  ),
  info(
    "termos-infantiles-bebes",
    "por-que-no-poner-agua-hirviendo-botellas-infantiles-pajita",
    "no echar agua caliente botella infantil con pajita",
    "Por Qué Nunca Echar Líquidos Calientes en Botellas Infantiles con Pajita",
    "Riesgo de salpicadura por presión interna al pulsar el botón y quemadura inmediata al succionar; límite máximo seguro de 40 °C en botellas de pajita.",
    ["Thermos FUNtainer 355 ml", "Owala Kids FreeSip"],
    ["agua caliente en termos funtainer", "peligro pajita liquido caliente niños", "temperatura maxima botella pajita"],
    "Guía esencial de seguridad infantil."
  ),
  info(
    "termos-infantiles-bebes",
    "limpieza-diaria-botellas-escolares-prevenir-moho",
    "como limpiar botella agua colegio niños moho pajita",
    "Rutina Semanal de Limpieza de Botellas Escolares (Adiós al Moho)",
    "Paso a paso en 3 minutos para desmontar válvula, pajita interna y anillo de silicona de botellas infantiles y evitar infecciones bucales o mal olor.",
    ["OXO Good Grips Cepillo Pajitas", "Cepillos Limpieza Biberon Silicona"],
    ["moho negro botella infantil", "desinfectar pajita colegio", "cada cuanto lavar botella niños"],
    "Guía de higiene escolar de muy alta demanda."
  ),
  info(
    "termos-infantiles-bebes",
    "zumos-batidos-botella-termica-colegio-higiene",
    "llevar zumo leche botella termica colegio recomendaciones",
    "¿Se Puede Llevar Zumo o Leche en la Botella Térmica del Colegio?",
    "Por qué el agua debe ir siempre en la botella principal con pajita y cómo transportar batidos o lácteos en envases fáciles de fregar sin obstruir válvulas.",
    ["Klean Kanteen Kid Classic", "Laken Infantil Inox"],
    ["zumo en botella acero niños", "leche con cacao en termo colegio", "limpiar batido pajita infantil"],
    "Guía práctica de alimentación e higiene escolar."
  ),
  info(
    "termos-infantiles-bebes",
    "acero-inoxidable-vs-tritan-botellas-escolares",
    "botella colegio acero inoxidable vs plastico tritan",
    "Acero Inoxidable vs Plástico Tritan para Niños: Peso vs Frío",
    "Comparativa honesta para familias: cuándo compensa el menor peso del Tritan (sin aislamiento) y cuándo es indispensable el acero térmico en colegios calurosos.",
    ["Thermos FUNtainer 355 ml", "CamelBak Eddy+ Kids"],
    ["mejor material botella colegio", "tritan libre bpa vs acero", "botella ligera colegio verano"],
    "Comparativa de materiales enfocada en público escolar."
  ),
  info(
    "termos-infantiles-bebes",
    "como-evitar-golpes-abolladuras-botella-patio-colegio",
    "proteger botella termica niños golpes patio colegio",
    "Cómo Proteger la Botella Térmica Escolar Contra Caídas en el Patio",
    "Uso de botas protectoras de silicona, fundas de neopreno con asa y revisión periódica del vacío tras caídas sobre hormigón escolar.",
    ["Bota Silicona Botella Infantil", "Laken Funda Neopreno"],
    ["funda protectora botella niños", "evitar abolladuras termo colegio", "bota silicona 350 ml"],
    "Guía práctica de protección y ahorro para familias."
  ),
  info(
    "termos-infantiles-bebes",
    "termo-papillas-en-avion-control-seguridad-bebe",
    "llevar termo agua bebe comida avion control aeropuerto",
    "Llevar Termos de Bebé y Agua Caliente en Avión: Excepción Legal",
    "Qué permite la normativa AENA y TSA sobre alimentación infantil (exención de 100 ml para agua de biberón y purés) y cómo facilitar el control sin retrasos.",
    ["Miniland Thermos Deluxe", "Miniland Thermetic"],
    ["pasar agua bebe aeropuerto", "termo papillas equipaje mano avion", "normativa aena comida bebe"],
    "Guía imprescindible para familias que viajan en avión."
  ),
  info(
    "termos-infantiles-bebes",
    "como-enfriar-biberon-rapido-con-termo-agua-fria",
    "metodo dos termos preparar biberon temperatura justa",
    "El Método de Mezcla para Preparar Biberones a 37 °C en Segundos",
    "Cómo combinar agua a 70 °C del termo con agua mineral fría esterilizada para lograr la temperatura exacta de toma sin esperar 15 minutos en la calle.",
    ["Miniland Thermos Deluxe 500 ml", "Suavinex Termo Liquidos"],
    ["mezclar agua caliente y fria biberon", "temperatura exacta toma bebe", "preparar formula rapido viaje"],
    "Truco práctico muy valorado por padres en desplazamientos."
  ),

  // =========================================================================
  // CLUSTER 7: botellas-diseno-materiales-especiales (21 TX + 19 INFO = 40)
  // =========================================================================
  tx(
    "botellas-diseno-materiales-especiales",
    "top-ranking",
    "mejores-botellas-termicas-diseno-ultraligeras-uv",
    "mejores botellas termicas diseno ultraligeras uv",
    "Mejores Botellas Térmicas de Diseño, Ultraligeras y Autolimpiables",
    "Ranking de las botellas térmicas más sofisticadas y ligeras en Amazon: Chilly's Series 2, 24Bottles Clima, LARQ PureVis UV-C, Corkcicle Canteen y Keith Titanium.",
    ["Chilly's Series 2", "24Bottles Clima", "LARQ PureVis UV-C", "Corkcicle Canteen", "Keith Titanium Ti3032"],
    ["botella termica diseño oficina", "botella autolimpiable uv", "botella termica mas ligera"],
    "Ranking comercial pilar de diseño urbano, tecnología UV y materiales especiales.",
    true,
    "Minimalist architectural editorial still life of three sleek designer insulated bottles in satin matte terracotta, brushed raw titanium, and matte ivory on a pale travertine shelf with soft sunlight"
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "top-ranking",
    "mejores-botellas-termicas-titanio-vidrio-ceramica",
    "mejores botellas termicas titanio vidrio ceramica",
    "Mejores Botellas Térmicas de Titanio, Vidrio y Cerámica (Sin Metal)",
    "Comparativa para puristas del sabor y personas sensibles al acero: botellas de titanio grado 1, interior cerámico y cristal borosilicato con funda protectora.",
    ["Keith Titanium Ti3032", "Snow Peak Kanpai", "Fellow Carter Move", "Kyocera CeramiSteel", "Equa Borosilicato"],
    ["botella termica titanio puro", "botella cristal funda silicona", "termo sin sabor a acero"],
    "Ranking comercial pilar de materiales alternativos premium."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "chillys-series-2-bottle-analisis-opiniones",
    "chillys series 2 bottle analisis opiniones",
    "Chilly's Series 2 Bottle (350 / 500 ml / 1 L): Análisis Completo",
    "Análisis de la renovada Chilly's Series 2: collarín antimicrobiano, base de goma silenciosa para escritorio, asa integrada y diferencias frente a la Original.",
    ["Chilly's Series 2 Bottle", "Chilly's Original", "24Bottles Clima"],
    ["chillys series 2 opiniones", "botella chillys 500 ml", "chillys amazon espana"],
    "Reseña individual de la Chilly's Series 2 Bottle."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "chillys-original-bottle-analisis-opiniones",
    "chillys original bottle analisis opiniones",
    "Chilly's Original Bottle: Análisis del Clásico Estampado",
    "Evaluación de la botella Chilly's Original de cuello estrecho y estampados icónicos: retención 24 h frío / 12 h calor, packaging regalo y durabilidad.",
    ["Chilly's Original Bottle", "Chilly's Series 2", "S'well Original"],
    ["chillys original opiniones", "botella chillys regalo", "chillys 500 ml cuello estrecho"],
    "Reseña individual de la Chilly's Original Bottle."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "chillys-series-2-coffee-cup-analisis",
    "chillys series 2 coffee cup analisis",
    "Chilly's Series 2 Coffee Cup (340 / 450 ml): Análisis Urbano",
    "Prueba de la taza térmica Chilly's Series 2 con mecanismo giratorio de bloqueo y base silenciosa: estética cuidada, 4 h de calor y si es realmente hermética.",
    ["Chilly's Series 2 Coffee Cup", "Kambukka Etna", "Fellow Carter Move"],
    ["chillys coffee cup opiniones", "taza cafe chillys gotea", "chillys 340 ml cafe"],
    "Reseña individual de la Chilly's Series 2 Coffee Cup."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "24bottles-clima-bottle-analisis-opiniones",
    "24bottles clima bottle analisis opiniones",
    "24Bottles Clima Bottle (500 / 850 ml): Análisis Ultraligera",
    "Análisis de la botella italiana 24Bottles Clima de solo 274 g en vacío: diseño carbono neutro, boca ideal para hielo, estética minimalista y comparativa con Chilly's.",
    ["24Bottles Clima Bottle", "Chilly's Series 2", "S'well Original"],
    ["24bottles clima opiniones", "botella italiana 24bottles", "botella termica ligera 500 ml"],
    "Reseña individual de la 24Bottles Clima Bottle."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "larq-bottle-purevis-uv-analisis-opiniones",
    "larq bottle purevis uv analisis opiniones",
    "LARQ Bottle PureVis UV-C: Análisis de la Botella Autolimpiable",
    "Prueba técnica de la botella inteligente LARQ PureVis con LED UV-C en la tapa: eficacia contra olores y bacterias, batería USB, peso y si justifica su precio.",
    ["LARQ Bottle PureVis", "LARQ Bottle PureVis 2", "Philips GoZero UV"],
    ["larq purevis opiniones", "botella autolimpiable luz uv", "larq bottle amazon"],
    "Reseña individual de la LARQ Bottle PureVis."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "larq-bottle-purevis-2-analisis-opiniones",
    "larq bottle purevis 2 analisis opiniones",
    "LARQ Bottle PureVis 2: Análisis con Filtro, Pajita y Seguimiento",
    "Evaluación de la segunda generación LARQ PureVis 2: combina desinfección UV-C, filtro nano-zero extraíble, sensores de hidratación en app y USB-C.",
    ["LARQ Bottle PureVis 2", "LARQ Bottle PureVis", "HidrateSpark PRO"],
    ["larq purevis 2 opiniones", "botella inteligente app agua", "larq purevis 2 vs 1"],
    "Reseña individual de la LARQ Bottle PureVis 2."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "swell-original-triple-layered-bottle-analisis",
    "swell original triple layered bottle analisis",
    "S'well Original Bottle: Análisis del Aislamiento Therma-S'well",
    "Análisis de la icónica botella S'well de triple pared con capa de cobre: silueta estilizada para bolso y coche, 36 h de frío y acabados efecto madera/piedra.",
    ["S'well Original Bottle", "24Bottles Clima", "Chilly's Original"],
    ["swell bottle opiniones", "botella swell triple pared", "swell 500 ml amazon"],
    "Reseña individual de la S'well Original Bottle."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "corkcicle-canteen-triple-insulated-analisis",
    "corkcicle canteen triple insulated analisis",
    "Corkcicle Canteen: Análisis de Laterales Planos y Triple Pared",
    "Prueba de la Corkcicle Canteen con lados ergonómicos planos antideslizantes, base de silicona y 25 h de agua helada para escritorio, playa y viajes.",
    ["Corkcicle Canteen", "S'well Original", "Chilly's Series 2"],
    ["corkcicle canteen opiniones", "botella lados planos corkcicle", "corkcicle 475 ml 750 ml"],
    "Reseña individual de la Corkcicle Canteen."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "keith-titanium-botella-termica-titanio-analisis",
    "keith titanium botella termica titanio analisis",
    "Keith Titanium Ti3032: Análisis de la Botella Térmica de Titanio",
    "Análisis técnico de la botella al vacío de titanio puro grado 1 Keith Titanium: peso pluma de 215 g, biocompatibilidad absoluta y cero regusto metálico.",
    ["Keith Titanium Ti3032", "Snow Peak Kanpai", "Boundless Voyage Titanium"],
    ["botella termica titanio opiniones", "keith titanium vacio", "termo titanio ultraligero"],
    "Reseña individual de la Keith Titanium Ti3032."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "hydro-flask-trail-series-ultralight-analisis",
    "hydro flask trail series ultralight analisis",
    "Hydro Flask Trail Series (710 / 946 ml): Análisis Ultraligera",
    "Evaluación de la Hydro Flask Trail Series fabricada con paredes de acero un 25% más finas y tapa perforada ligera: ideal para trekking donde cada gramo cuenta.",
    ["Hydro Flask Trail Series", "Hydro Flask Wide Mouth", "Thermos Ultimate Series"],
    ["hydro flask trail series opiniones", "botella termica trekking ligera", "hydro flask ligera peso"],
    "Reseña individual de la Hydro Flask Trail Series."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "single-product",
    "kambukka-reno-insulated-analisis-opiniones",
    "kambukka reno insulated analisis opiniones",
    "Kambukka Reno Insulated (500 ml): Análisis de Tapa Twist Doble",
    "Prueba de la botella térmica Kambukka Reno con tapa de doble rosca (boquilla estrecha arriba y apertura ancha abajo para hielo y limpieza fácil).",
    ["Kambukka Reno Insulated", "Chilly's Series 2", "24Bottles Clima"],
    ["kambukka reno opiniones", "botella kambukka 500 ml", "kambukka reno vs etna"],
    "Reseña individual de la Kambukka Reno Insulated."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "product-type",
    "botellas-termicas-ultraligeras-menos-300-gramos",
    "botellas termicas ultraligeras menos 300 gramos",
    "Botellas Térmicas Ultraligeras (< 300 g) para Viajar sin Peso",
    "Comparativa de los termos y botellas de doble pared más livianos del mercado (Zojirushi, Keith Titanium, 24Bottles Clima, Stanley AeroLight y Trail Series).",
    ["Zojirushi SM-SD48", "Keith Titanium Ti3032", "24Bottles Clima 500 ml", "Stanley AeroLight 470 ml"],
    ["botella termica que menos pesa", "termo ultraligero bolso avion", "botella acero ligera"],
    "Subcategoría orientada a peso pluma (< 300 g vacío)."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "product-type",
    "botellas-termicas-pantalla-led-temperatura-digital",
    "botellas termicas pantalla led temperatura digital",
    "Termos con Pantalla LED de Temperatura: ¿Merecen la Pena?",
    "Análisis honesto de botellas con termómetro digital en la tapa: precisión real del sensor, duración de la pila no reemplazable y mejores modelos en Amazon.",
    ["Termo Inteligente LED Acero 304", "HidrateSpark PRO", "Xiaomi Mijia Thermos"],
    ["termo con termometro digital opiniones", "botella pantalla temperatura", "cuanto dura pila termo led"],
    "Subcategoría comercial de termos con pantalla LED digital."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "product-type",
    "botellas-vidrio-borosilicato-funda-silicona",
    "botellas vidrio borosilicato funda silicona",
    "Botellas de Vidrio Borosilicato con Funda de Silicona: Pureza",
    "Guía de compra de botellas de cristal resistente para oficina y yoga que garantizan 0% transferencia de sabor, analizando sus límites de retención térmica.",
    ["Equa Mismatch Borosilicato", "Bkr Botella Cristal Silicona", "Laken Borosilicato", "Ello Syndicate Glass"],
    ["botella cristal funda silicona", "botella agua vidrio oficina", "borosilicato vs acero"],
    "Subcategoría de botellas reutilizables de vidrio borosilicato."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "product-type",
    "botellas-inteligentes-recordatorio-hidratacion-app",
    "botellas inteligentes recordatorio hidratacion app",
    "Botellas Inteligentes con Aviso Luminoso y App de Hidratación",
    "Comparativa de botellas conectadas Bluetooth que brillan para recordarte beber agua y registran tus mililitros diarios en Apple Health y Android.",
    ["HidrateSpark PRO Steel", "LARQ Bottle PureVis 2", "WaterH Boost Smart"],
    ["hidratespark pro opiniones", "botella te avisa beber agua", "botella smart bluetooth"],
    "Subcategoría de botellas inteligentes con seguimiento de hidratación."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "brand",
    "mejores-botellas-chillys-comparativa-modelos",
    "mejores botellas chillys comparativa modelos",
    "Mejores Botellas Chilly's: Comparativa Original vs Series 2",
    "Guía completa del catálogo Chilly's en Amazon: tamaños 260 ml a 1 L, diferencias entre Original y Series 2, Coffee Cup y fiambreras térmicas.",
    ["Chilly's Series 2 Bottle", "Chilly's Original Bottle", "Chilly's Series 2 Coffee Cup", "Chilly's Food Pot"],
    ["catalogo chillys amazon", "que botella chillys comprar", "chillys original vs series 2"],
    "Guía comercial de marca para Chilly's."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "brand",
    "mejores-botellas-klean-kanteen-comparativa",
    "mejores botellas klean kanteen comparativa",
    "Mejores Botellas Klean Kanteen: Classic, TKWide, TKPro y Kids",
    "Guía completa de la marca pionera ecológica Klean Kanteen: opciones monocapa vs aisladas Climate Lock, acero 90% reciclado y tapas libres de plástico.",
    ["Klean Kanteen TKWide", "Klean Kanteen TKPro", "Klean Kanteen Classic Insulated", "Klean Kanteen Kids"],
    ["catalogo klean kanteen", "klean kanteen tkwide vs classic", "botellas ecologicas b corp"],
    "Guía comercial completa de Klean Kanteen."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "vs-comparison",
    "chillys-original-vs-chillys-series-2-diferencias",
    "chillys original vs chillys series 2 diferencias",
    "Chilly's Original vs Chilly's Series 2: Todas las Diferencias",
    "Comparamos el cuello estrecho clásico frente a la nueva boca ergonómica antimicrobiana, base de silicona, asa y facilidad de limpieza de la Series 2.",
    ["Chilly's Original Bottle", "Chilly's Series 2 Bottle"],
    ["diferencias chillys 1 y 2", "merece la pena chillys series 2"],
    "Comparativa directa Chilly's Original vs Series 2."
  ),
  tx(
    "botellas-diseno-materiales-especiales",
    "vs-comparison",
    "chillys-series-2-vs-24bottles-clima",
    "chillys series 2 vs 24bottles clima",
    "Chilly's Series 2 vs 24Bottles Clima: Duelo de Diseño Urbano",
    "Enfrentamos las dos botellas térmicas de diseño más vendidas en Europa: peso en bolso, base silenciosa, boca de hielo, resistencia de pintura y precio.",
    ["Chilly's Series 2 Bottle", "24Bottles Clima Bottle"],
    ["chillys o 24bottles", "mejor botella diseño 500 ml", "comparativa chillys 24bottles"],
    "Duelo comercial Chilly's Series 2 vs 24Bottles Clima."
  ),
  // INFO CLUSTER 7 (19)
  info(
    "botellas-diseno-materiales-especiales",
    "acero-inoxidable-18-8-vs-18-10-vs-316-termos",
    "acero inoxidable 18 8 vs 18 10 vs 316 en termos",
    "Acero Inoxidable 18/8 (304) vs 18/10 vs 316 en Termos: Diferencias",
    "Qué significan los porcentajes de cromo, níquel y molibdeno en la metalurgia alimentaria de botellas térmicas y cuándo importa realmente el grado 316.",
    ["YETI Rambler Chug", "Emsa Travel Mug 18/10"],
    ["que es acero sus304 sus316", "diferencia acero 18/8 y 18/10", "mejor acero botella agua"],
    "Artículo técnico de altísima demanda en Google Trends sobre materiales."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "botellas-titanio-vs-acero-inoxidable-comparativa",
    "botella termica titanio vs acero inoxidable diferencias",
    "Titanio vs Acero Inoxidable en Botellas Térmicas: ¿Compensa?",
    "Comparativa física de peso, resistencia a ácidos/cítricos, biocompatibilidad, conductividad térmica y coste entre titanio puro grado 1 y acero 18/8.",
    ["Keith Titanium Ti3032", "Hydro Flask Trail Series"],
    ["ventajas termo titanio", "titanio guarda menos calor que acero", "botella mas ligera mundo"],
    "Comparativa metalúrgica entre titanio y acero inoxidable."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "aluminio-vs-acero-inoxidable-cantimploras-revestimiento",
    "botella aluminio vs acero inoxidable cual es mas segura",
    "Aluminio vs Acero Inoxidable en Botellas: Por Qué el Aluminio Lleva Barniz",
    "Por qué las cantimploras de aluminio necesitan revestimiento interior epoxi, qué pasa si se abollan y por qué no aíslan el calor/frío como el acero al vacío.",
    ["Laken Classic Inox", "Klean Kanteen Classic"],
    ["peligro aluminio abollado botella", "es seguro beber en botella aluminio", "diferencia aluminio y acero"],
    "Guía de salud y materiales muy consultada."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "que-significa-libre-bpa-bps-ftalatos-tritan-pp5",
    "que significa libre de bpa bps ftalatos tritan pp5",
    "Libre de BPA, BPS y Ftalatos: Guía de Plásticos Tritan y PP (#5)",
    "Cómo leer los códigos de reciclaje en tapas y pajitas de botellas térmicas, por qué evitar el policarbonato #7 antiguo y por qué Tritan y PP5 son seguros.",
    ["Owala FreeSip", "Nalgene Sustain Tritan"],
    ["que plastico llevan tapas termos", "es seguro plastico pp5 agua caliente", "diferencia bpa y bps"],
    "Guía educativa de seguridad de polímeros alimentarios."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "como-funciona-luz-uv-c-botellas-autolimpiables",
    "como funciona botella autolimpiable luz uv c eficacia",
    "Cómo Funciona la Luz UV-C en Botellas Autolimpiables (y Qué No Limpia)",
    "Longitud de onda germicida (270–280 nm), qué bacterias y virus inactiva en agua clara y por qué sigue sin eliminar turbidez, sedimentos, metales ni biofilm en roscas.",
    ["LARQ Bottle PureVis", "LARQ Bottle PureVis 2"],
    ["sirven botellas luz uv", "uv-c elimina mal olor botella", "limitaciones larq purevis"],
    "Análisis científico riguroso sobre tecnología UV-C portátil."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "es-seguro-dejar-agua-varios-dias-botella-acero",
    "cuantos dias puede estar el agua en una botella de acero",
    "¿Es Seguro Dejar Agua Varios Días en una Botella de Acero Cerrada?",
    "Microbiología doméstica: el acero no degrada el agua, pero el contacto bucal inocula bacterias que se multiplican en 24–48 h; pautas exactas de renovación.",
    ["LARQ Bottle PureVis", "Chilly's Series 2"],
    ["agua estancada botella acero", "caduca agua en termo cerrado", "bacterias saliva botella agua"],
    "Consulta frecuente de salud e higiene diaria."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "se-oxidan-termos-acero-inoxidable-por-dentro",
    "manchas oxido dentro termo acero inoxidable solucion",
    "¿Se Oxidan los Termos de Acero por Dentro? Óxido vs Hierro del Agua",
    "Diferencia entre corrosión real por cloro/lejía y depósitos rojizos de hierro del agua del grifo, más cómo eliminar manchas superficiales de forma segura.",
    ["Bottle Bright Pastillas", "Acido Citrico Alimentario"],
    ["puntos oxido fondo botella acero", "es toxico oxido en termo", "quitar oxido acero 304"],
    "Diagnóstico y solución ante manchas rojizas en botellas de acero."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "reacciona-acero-inoxidable-limon-citricos-kombucha",
    "se puede poner agua con limon zumo en botella acero",
    "¿Se Puede Llevar Agua con Limón, Zumos o Kombucha en Acero 18/8?",
    "Resistencia real del acero 304/316 frente al pH ácido de cítricos y vinagres, límite de horas recomendado y por qué el acero barato sin grado alimentario sí sabe a metal.",
    ["Keith Titanium Ti3032", "Equa Borosilicato"],
    ["limon daña acero inoxidable termo", "zumo naranja botella termica", "kombucha en termo acero"],
    "Guía química de compatibilidad con bebidas ácidas."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "alergia-niquel-botellas-acero-inoxidable-alternativas",
    "alergia al niquel que botella termica usar",
    "Alergia al Níquel y Botellas de Acero 18/8: Riesgo Real y Alternativas",
    "Cuánto níquel contiene el acero 18/8 (8%) y 18/10 (10%), qué dicen dermatólogos sobre liberación en agua fría frente a bebidas ácidas y alternativas en titanio o vidrio.",
    ["Keith Titanium Ti3032", "Fellow Carter Move Ceramica"],
    ["termo sin niquel alergia", "acero 304 alergia niquel", "botella titanio vidrio sin metal"],
    "Guía especializada de salud para personas con sensibilidad al níquel."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "silicona-grado-platino-vs-estandar-juntas-termos",
    "silicona platino vs silicona normal boquillas termos",
    "Silicona de Grado Platino vs Estándar en Juntas y Boquillas",
    "Por qué la silicona curada con platino absorbe menos olores, resiste mejor el agua hirviendo sin amarillear y supera pruebas LFGB frente a juntas baratas.",
    ["Juntas Silicona Grado Alimentario", "Pura Kiki Silicona Platino"],
    ["que es silicona platino alimentaria", "goma termo huele mal solucion", "certificacion lfgb silicona"],
    "Artículo técnico sobre elastómeros en contacto con bebidas."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "que-significan-codigos-base-termo-sus304-sus316-pp5",
    "que significa sus304 sus316 en la base de un termo",
    "Qué Significan los Códigos SUS304, SUS316 y PP5 en tu Termo",
    "Guía rápida para descifrar las siglas grabadas en el fondo de botellas térmicas y tapas (normas JIS japonesas, AISI estadounidenses y símbolos copa-tenedor).",
    ["Zojirushi SM-SD48", "Stanley Classic Legendary"],
    ["sus304 es seguro", "diferencia sus304 y sus316", "simbolo copa tenedor botella"],
    "Guía educativa sobre marcado industrial en recipientes."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "certificaciones-alimentarias-lfgb-fda-termos",
    "certificacion lfgb vs fda botellas acero inoxidable",
    "Certificaciones LFGB Europea y FDA en Termos: Qué Garantizan",
    "Qué ensayos de migración de metales pesados y ftalatos exige la norma alemana LFGB frente a la FDA estadounidense al comprar botellas en Amazon.",
    ["Emsa Travel Mug", "Laken Classic Inox"],
    ["normativa europea botellas agua", "test migracion acero inoxidable", "como elegir termo seguro"],
    "Guía de estándares regulatorios de seguridad alimentaria."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "como-quitar-sabor-metalico-termo-nuevo-primer-uso",
    "como curar quitar sabor metalico termo nuevo primer uso",
    "Cómo Quitar el Sabor Metálico de un Termo Nuevo Antes de Estrenarlo",
    "Lavado inicial paso a paso para retirar residuos microscópicos de aceites de pulido industrial y comprobar la estanqueidad antes de usarlo por primera vez.",
    ["Bottle Bright Pastillas", "Hydro Flask Wide Mouth"],
    ["estrenar botella termica consejos", "lavar termo nuevo bicarbonato", "termo nuevo sabe a metal"],
    "Guía práctica de primer uso muy buscada."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "pintura-powder-coat-vs-esmalte-brillante-termos",
    "pintura powder coat botellas termicas resistencia rayones",
    "Recubrimiento Powder Coat vs Pintura Brillante en Botellas Térmicas",
    "Cómo se aplica la pintura electrostática en polvo, por qué mejora el agarre con manos mojadas y cómo evitar desconchones en mochilas con llaves.",
    ["Hydro Flask Wide Mouth", "YETI Rambler Chug"],
    ["termo se pela pintura", "mejor acabado botella acero", "klean coat durabilidad"],
    "Guía técnica sobre acabados exteriores de botellas."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "bambu-exterior-en-termos-cuidados-grietas",
    "cuidar termo con bambu exterior madera tapa grietas",
    "Termos con Bambú Exterior o Tapa de Madera: Cómo Evitar Grietas",
    "Por qué nunca debes remojar ni meter al lavavajillas tapas o cuerpos de bambú, cómo hidratar la madera con aceite mineral alimentario y prevenir moho.",
    ["Laken Botella Tapa Bambu", "Klean Kanteen Bamboo Cap"],
    ["tapa bambu termo moho", "se agrieta madera botella", "limpiar termo bambu"],
    "Guía de mantenimiento para diseños con madera y bambú."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "pasar-botella-termica-avion-control-seguridad-aena-tsa",
    "se puede llevar botella termica en el avion equipaje mano",
    "Llevar Botella Térmica en el Avión: Control AENA y TSA sin Problemas",
    "Regla exacta para pasar controles de seguridad aeroportuarios (100% vacía, sin hielo derretido), fuentes de rellenado tras el escáner y truco de cabina.",
    ["24Bottles Clima 500 ml", "Owala FreeSip 24 oz"],
    ["pasar termo vacio aeropuerto", "botella acero control seguridad avion", "hielo en termo aeropuerto"],
    "Tendencia permanente en Google Trends para viajeros."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "por-que-botella-pajita-escupe-agua-en-avion-presion",
    "botella pajita tira agua en avion presion cabina",
    "Por Qué tu Botella con Pajita Escupe Agua al Abrirla en el Avión",
    "Física de la presurización de cabina (equivalente a 2.400 m de altitud): el aire atrapado empuja el líquido por el tubo; cómo desenroscar media vuelta primero.",
    ["Owala FreeSip", "Hydro Flask Flex Straw"],
    ["abrir termo en avion consejos", "presion cabina botella agua", "termo gotea volando"],
    "Guía práctica viral entre viajeros frecuentes."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "es-toxico-beber-termo-pintura-descascarada-abollado",
    "es malo beber de una botella termica abollada o pelada",
    "¿Es Tóxico Beber de una Botella Abollada o con Pintura Pelada?",
    "Diferencia entre pintura exterior sin contacto con el agua, golpes internos y daños en la soldadura inferior para saber cuándo seguir usándola y cuándo retirarla.",
    ["Bota Silicona Protectora", "YETI Rambler Chug"],
    ["peligro botella acero rayada", "pintura pelada termo toxicidad", "cuando cambiar botella agua"],
    "Guía de tranquilidad y seguridad ante desgaste normal."
  ),
  info(
    "botellas-diseno-materiales-especiales",
    "kit-hidratacion-festivales-parques-turismo-verano",
    "que botella termica llevar festival parque tematico turismo",
    "Kit de Hidratación Reutilizable para Turismo Urbano y Festivales",
    "Qué capacidad y peso elegir para caminar 15 km a 35 °C, fundas manos libres, normas de acceso en museos/conciertos y cómo localizar fuentes públicas.",
    ["Funda Bandolera Neopreno Botella", "24Bottles Clima 500 ml"],
    ["botella ligera viajar verano", "llevar termo turismo ciudad", "funda correa botella viaje"],
    "Guía práctica orientada a viajeros urbanos."
  ),

  // =========================================================================
  // CLUSTER 8: accesorios-repuestos-termos (21 TX + 19 INFO = 40)
  // =========================================================================
  tx(
    "accesorios-repuestos-termos",
    "top-ranking",
    "mejores-accesorios-repuestos-stanley-owala-hydro-flask",
    "mejores accesorios repuestos stanley owala hydro flask",
    "Mejores Tapas, Fundas y Accesorios para Stanley, Owala y Hydro Flask",
    "Ranking de los mejores accesorios útiles en Amazon: tapas antifugas, botas protectoras de silicona, fundas bandolera, sorbetes de repuesto y adaptadores de coche.",
    ["Bota Silicona Stanley/Owala", "Funda Bandolera Neopreno 40 oz", "Kit Spill Stopper Stanley", "Hydro Flask Flex Straw Cap", "Adaptador Posavasos Coche"],
    ["accesorios stanley quencher amazon", "accesorios owala freesip", "repuestos botellas termicas"],
    "Ranking pilar comercial del ecosistema de accesorios y repuestos.",
    true,
    "Clean Scandinavian oak bench flat-lay showcasing insulated bottle accessories: matte silicone protective boots, replacement flip lids, reusable Tritan and steel straws, and neoprene crossbody pouch in crisp daylight"
  ),
  tx(
    "accesorios-repuestos-termos",
    "top-ranking",
    "mejores-kits-cepillos-limpiar-botellas-termicas",
    "mejores kits cepillos limpiar botellas termicas",
    "Mejores Kits, Cepillos y Pastillas para Limpiar Termos y Pajitas",
    "Comparativa de los mejores sets de limpieza en Amazon: cepillos largos de silicona, limpiadores 3-en-1 de juntas/ranuras, cepillos de pajitas y pastillas efervescentes.",
    ["OXO Good Grips Water Bottle Cleaning Set", "Bottle Bright Pastillas", "Kit Cepillo Silicona 3 en 1", "Cepillos Pajitas Acero", "Escurridor Vertical Botellas"],
    ["cepillo limpiar termos largos", "pastillas limpiadoras botellas acero", "limpiador juntas tapas termos"],
    "Ranking comercial pilar de accesorios de higiene y limpieza de termos.",
    true,
    "Bright sunlit minimalist kitchen marble counter displaying an organized bottle cleaning kit: long soft silicone bottle brush, narrow straw brushes, groove gasket detailer, and clean glass jar of effervescent cleaning tablets"
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "oxo-good-grips-set-limpieza-botellas-analisis",
    "oxo good grips set limpieza botellas analisis",
    "OXO Good Grips Set Limpieza de Botellas y Pajitas: Análisis",
    "Análisis del set 3-en-1 OXO Good Grips en Amazon: cepillo largo de cerdas suaves, limpiador de pajitas y gancho de precisión para juntas de tapas herméticas.",
    ["OXO Good Grips Water Bottle Cleaning Set", "Bottle Bright Pastillas"],
    ["oxo set limpieza botellas opiniones", "cepillo oxo termos amazon", "mejor cepillo botellas acero"],
    "Reseña individual del set OXO Good Grips."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "bottle-bright-pastillas-limpiadoras-termos-analisis",
    "bottle bright pastillas limpiadoras termos analisis",
    "Pastillas Bottle Bright para Termos: Análisis Contra Olor y Manchas",
    "Prueba de las pastillas efervescentes biodegradables Bottle Bright sin cloro: eficacia real sobre taninos de café, té y olores sin dañar el acero 18/8.",
    ["Bottle Bright Pastillas Limpiadoras", "OXO Good Grips Cleaning Set"],
    ["bottle bright opiniones", "tabletas limpiar termo cafe", "pastillas efervescentes botellas"],
    "Reseña individual de Bottle Bright."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "hydro-flask-flex-straw-cap-repuesto-analisis",
    "hydro flask flex straw cap repuesto analisis",
    "Hydro Flask Wide Mouth Flex Straw Cap (Repuesto): Análisis",
    "Análisis de la tapa oficial de repuesto Hydro Flask Flex Straw: compatibilidad exacta con bocas anchas, longitud de corte de pajitas, hermeticidad y limpieza.",
    ["Hydro Flask Flex Straw Cap", "Hydro Flask Flex Chug Cap", "Hydro Flask Flex Sip Lid"],
    ["tapa repuesto hydro flask pajita", "flex straw cap opiniones", "recambio tapa hydro flask"],
    "Reseña individual de la tapa de repuesto Hydro Flask Flex Straw Cap."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "yeti-rambler-chug-cap-repuesto-analisis",
    "yeti rambler chug cap repuesto analisis",
    "YETI Rambler Chug Cap (Tapa Repuesto): Análisis y Compatibilidad",
    "Evaluación del tapón oficial YETI Chug Cap de dos piezas: con qué botellas Rambler encaja, límite con bebidas hirviendo y comparación con el HotShot Cap.",
    ["YETI Rambler Chug Cap", "YETI Rambler HotShot Cap", "YETI Straw Cap"],
    ["tapon chug cap yeti repuesto", "yeti chug cap compatible", "recambio tapa yeti rambler"],
    "Reseña individual del YETI Rambler Chug Cap."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "yeti-magslider-lid-repuesto-analisis",
    "yeti magslider lid repuesto analisis",
    "YETI MagSlider Lid y Pack de Imanes: Análisis de Repuesto",
    "Análisis de las tapas deslizantes magnéticas originales YETI MagSlider (10, 20 y 30 oz): medidas compatibles, desmontaje de imán y nivel real contra salpicaduras.",
    ["YETI MagSlider Lid", "YETI Stronghold Lid", "YETI Straw Lid"],
    ["tapa magslider yeti repuesto", "iman repuesto yeti", "tapa vaso yeti amazon"],
    "Reseña individual de la YETI MagSlider Lid."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "tapa-antifugas-flip-straw-compatible-stanley-quencher",
    "tapa antifugas flip straw compatible stanley quencher",
    "Tapas Antifugas Flip Straw Compatibles con Stanley Quencher 40 oz",
    "Análisis de tapas de recambio con pajita abatible 100% estancas diseñadas para convertir un Stanley Quencher H2.0 clásico en vaso antiderrames.",
    ["Tapa Flip Straw Compatible Stanley 40 oz", "Kit Spill Stopper Stanley"],
    ["tapa hermetica para stanley quencher", "recambio tapa antifugas stanley", "convertir stanley h20 antifugas"],
    "Reseña individual del recambio estrella para Stanley Quencher."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "owala-freesip-tapa-boton-repuesto-analisis",
    "owala freesip tapa boton repuesto analisis",
    "Repuestos para Owala FreeSip: Tapa, Botón, Resorte y Juntas",
    "Guía de compra y análisis de kits de repuesto compatibles para Owala FreeSip (16, 24, 32 y 40 oz): cómo sustituir el botón roto, la goma de la boquilla o la pajita.",
    ["Kit Boton Repuesto Owala FreeSip", "Juntas Silicona Owala", "Pajitas Repuesto Owala"],
    ["recambio tapa owala freesip", "se rompio boton owala", "junta silicona repuesto owala"],
    "Reseña individual de kits de repuesto para Owala FreeSip."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "tapon-pico-cebador-repuesto-stanley-classic",
    "tapon pico cebador repuesto stanley classic",
    "Tapón Pico Cebador Repuesto para Stanley Classic 1 L y 1,4 L",
    "Análisis de los tapones cebadores compatibles con rosca Stanley Classic: precisión del chorro para mate, calidad de la silicona y compatibilidad por año de fabricación.",
    ["Tapon Cebador Compatible Stanley Classic", "Stanley Classic 1L"],
    ["tapon matero para termo stanley", "repuesto pico cebador stanley", "adaptador mate stanley amazon"],
    "Reseña individual del tapón pico cebador de repuesto para Stanley."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "klean-kanteen-tkwide-cafe-twist-cap-analisis",
    "klean kanteen tkwide cafe twist cap analisis",
    "Klean Kanteen TKWide Café Cap y Twist Cap: Análisis de Tapas",
    "Prueba de las tapas intercambiables oficiales de Klean Kanteen TKWide: hermeticidad de la Café Cap para bebidas calientes frente a la Twist Cap con pajita de acero.",
    ["Klean Kanteen TKWide Cafe Cap", "Klean Kanteen Twist Cap", "Klean Kanteen Loop Cap"],
    ["tapa cafe klean kanteen", "recambio tapon tkwide", "tapa pajita acero klean kanteen"],
    "Reseña individual de las tapas oficiales Klean Kanteen TKWide."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "adaptador-expansor-posavasos-coche-botellas-grandes",
    "adaptador expansor posavasos coche botellas grandes",
    "Adaptador Expansor de Posavasos de Coche para Botellas 1L / 40 oz",
    "Análisis de los mejores expansores con base ajustable y pestañas de goma para sujetar Hydro Flask 32/40 oz, YETI Rambler 36 oz y Nalgene en cualquier coche.",
    ["Swigzy Car Cup Holder Expander", "Seven Sparta Cup Holder Expander", "JoyTutus Expansor Posavasos"],
    ["adaptador posavasos botella 1 litro", "sujetar hydro flask en coche", "cup holder expander amazon"],
    "Reseña individual de expansores de posavasos automotrices."
  ),
  tx(
    "accesorios-repuestos-termos",
    "single-product",
    "funda-bandolera-neopreno-stanley-40-oz-botellas",
    "funda bandolera neopreno stanley 40 oz botellas",
    "Funda Bandolera de Neopreno con Bolsillo para Stanley 40 oz y 1L",
    "Análisis de fundas portabotellas con correa acolchada y bolsillo para móvil y llaves: protección contra arañazos, manos libres en paseos y tallas exactas.",
    ["Funda Bandolera Neopreno Stanley 40 oz", "Funda Neopreno Botella 1L", "Asa Paracord Mosqueton"],
    ["bolso portabotellas stanley 40 oz", "funda correa botella termica", "portatermo bandolera amazon"],
    "Reseña individual de fundas bandolera de neopreno."
  ),
  tx(
    "accesorios-repuestos-termos",
    "product-type",
    "botas-silicona-protectoras-botellas-termicas",
    "botas silicona protectoras botellas termicas",
    "Botas de Silicona Protectoras para Stanley, Owala y Hydro Flask",
    "Guía de tallas exactas (7,5 cm para tumblers y 24 oz; 9 cm para 32/40 oz) para proteger la base contra abolladuras y eliminar el ruido al apoyar la botella.",
    ["Bota Silicona 7.5 cm Stanley Quencher", "Bota Silicona 9 cm Hydro Flask 32 oz", "Owala Silicone Boot"],
    ["protector base silicona botella", "medida bota silicona owala 32 oz", "funda base stanley quencher"],
    "Subcategoría específica de botas protectoras de silicona."
  ),
  tx(
    "accesorios-repuestos-termos",
    "product-type",
    "sorbetes-pajitas-repuesto-stanley-owala-hydro-flask",
    "sorbetes pajitas repuesto stanley owala hydro flask",
    "Sorbetes y Pajitas de Repuesto (Tritan, Silicona y Acero 30/40 oz)",
    "Cómo acertar con el diámetro (8–10 mm) y longitud exacta (25–31 cm) de pajitas de repuesto compatibles con Stanley Quencher, Owala FreeSip y Hydro Flask.",
    ["Pack Pajitas Tritan Stanley 40 oz", "Pajitas Repuesto Owala 24/32 oz", "Pajitas Silicona Extra Largas", "Straw Toppers Silicona"],
    ["pajitas repuesto stanley 40 oz", "sorbetes largos botella termica", "capuchones cubre pajita silicona"],
    "Subcategoría de sorbetes/pajitas y capuchones higiénicos."
  ),
  tx(
    "accesorios-repuestos-termos",
    "product-type",
    "juntas-toricas-anillos-silicona-repuesto-termos",
    "juntas toricas anillos silicona repuesto termos",
    "Juntas Tóricas y Anillos de Silicona de Repuesto para Termos",
    "Cómo medir el diámetro exterior e interior de la goma desgastada de tu tapa y qué kits de juntas alimentarias sin BPA devuelven la estanqueidad original.",
    ["Juntas Silicona Repuesto Stanley", "Anillos Silicona Contigo West Loop", "Juntas Repuesto Owala FreeSip", "Juntas Repuesto Hydro Flask"],
    ["goma repuesto tapa termo", "anillo silicona botella gotea", "empaque repuesto termo amazon"],
    "Subcategoría técnica de juntas y sellos de repuesto."
  ),
  tx(
    "accesorios-repuestos-termos",
    "product-type",
    "escurridores-verticales-botellas-termicas-tapas",
    "escurridores verticales botellas termicas tapas",
    "Escurridores Verticales para Secar Botellas Térmicas y Tapas",
    "Selección de soportes ventilados de acero y silicona para secar termos boca abajo sin atrapar humedad ni bacterias, con bandeja recogegotas para tapas y pajitas.",
    ["Escurridor Botellas Termicas Acero", "Soporte Secado Botellas Silicona", "OXO Escurridor Vertical"],
    ["como secar botellas boca abajo", "soporte secar termos cocina", "escurridor botellas reutilizables"],
    "Subcategoría de secado higiénico para botellas y tapas."
  ),
  tx(
    "accesorios-repuestos-termos",
    "brand",
    "mejores-accesorios-compatibles-stanley-amazon",
    "mejores accesorios compatibles stanley amazon",
    "Guía de Accesorios Compatibles para Stanley: Quencher y Classic",
    "Recopilación completa de mejoras reales para tu Stanley en Amazon: tapas antifugas, kits Spill Stopper, botas de 7,5 cm, fundas bandolera y picos cebadores.",
    ["Bota Silicona Stanley 7.5 cm", "Kit Spill Stopper Stanley", "Tapa Flip Straw Stanley", "Funda Bandolera 40 oz", "Tapon Cebador Stanley"],
    ["accesorios utiles stanley quencher", "mejoras vaso stanley amazon", "repuestos originales stanley"],
    "Guía comercial de marca centrada en el ecosistema de accesorios Stanley."
  ),
  tx(
    "accesorios-repuestos-termos",
    "brand",
    "mejores-tapas-accesorios-yeti-rambler",
    "mejores tapas accesorios yeti rambler",
    "Guía de Tapas y Accesorios Oficiales YETI Rambler: Compatibilidad",
    "Qué tapa YETI sirve para cada botella o tumbler: Chug Cap, HotShot Cap, Straw Cap, MagSlider Lid, Stronghold Lid, asas Bottle Sling y tablas de medidas.",
    ["YETI Chug Cap", "YETI HotShot Cap", "YETI Straw Cap", "YETI MagSlider Lid", "YETI Rambler Bottle Sling"],
    ["tapas compatibles yeti rambler", "accesorios oficiales yeti amazon", "funda yeti bottle sling"],
    "Guía comercial de marca centrada en tapas y accesorios YETI."
  ),
  tx(
    "accesorios-repuestos-termos",
    "vs-comparison",
    "cepillo-silicona-vs-cerdas-nailon-limpiar-termos",
    "cepillo silicona vs cerdas nailon limpiar termos",
    "Cepillo de Silicona vs Cerdas de Nailon para Termos: ¿Cuál Limpia Mejor?",
    "Comparativa práctica de higiene, arrastre de manchas de café/té, durabilidad y secado entre cepillos largos de silicona y cepillos clásicos de cerdas.",
    ["OXO Good Grips Cepillo Cerdas", "Cepillo Largo Silicona Botellas"],
    ["mejor cepillo limpiar botellas acero", "cepillo silicona quita manchas cafe"],
    "Comparativa directa de herramientas de limpieza de termos."
  ),
  tx(
    "accesorios-repuestos-termos",
    "vs-comparison",
    "bota-silicona-vs-funda-neopreno-proteger-termo",
    "bota silicona vs funda neopreno proteger termo",
    "Bota de Silicona vs Funda de Neopreno: ¿Cómo Proteger tu Termo?",
    "Comparamos protección inferior antideslizante que mantiene visible el diseño frente a la funda integral con correa bandolera y aislamiento extra.",
    ["Bota Silicona Protectora", "Funda Neopreno Correa Botella"],
    ["funda o bota para botella termica", "proteger botella golpes arañazos"],
    "Duelo comercial entre bota de silicona y funda de neopreno."
  ),
  // INFO CLUSTER 8 (19)
  info(
    "accesorios-repuestos-termos",
    "como-quitar-mal-olor-humedad-botella-termica",
    "como quitar mal olor humedad botella termica acero",
    "Cómo Quitar el Mal Olor a Humedad de una Botella Térmica de Acero",
    "Por qué aparece olor a agua estancada en botellas cerradas húmedas y 4 métodos probados (bicarbonato, vinagre, ácido cítrico y desmontaje de goma) para eliminarlo.",
    ["Bottle Bright Pastillas", "OXO Good Grips Set Limpieza"],
    ["mi botella termica huele mal", "quitar olor humedad termo acero", "desodorizar botella reutilizable"],
    "Artículo informativo pilar de altísima tendencia en Google Trends."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-eliminar-moho-negro-juntas-silicona-termo",
    "como eliminar moho negro goma silicona tapa termo",
    "Cómo Eliminar el Moho Negro de las Juntas de Silicona de tu Termo",
    "Guía paso a paso para extraer anillos ocultos con un palillo romo, eliminar esporas negras con vinagre blanco caliente o agua oxigenada y cuándo reemplazar la goma.",
    ["Juntas Silicona Repuesto", "OXO Good Grips Limpiador Juntas"],
    ["moho negro tapa botella agua", "limpiar empaque silicona termo", "quitar hongos goma termo"],
    "Tendencia viral constante en Google Trends sobre moho oculto en tapas."
  ),
  info(
    "accesorios-repuestos-termos",
    "limpiar-termo-bicarbonato-vs-vinagre-proporciones",
    "limpiar termo con bicarbonato y vinagre proporciones",
    "Limpiar un Termo con Bicarbonato vs Vinagre: Proporciones y Errores",
    "Por qué mezclar bicarbonato y vinagre a la vez se neutraliza (solo hace espuma) y cómo usarlos en fases separadas para eliminar grasa, olor y cal de forma científica.",
    ["OXO Good Grips Cepillo", "Bottle Bright Pastillas"],
    ["bicarbonato o vinagre para termo", "nunca cerrar termo con vinagre bicarbonato", "limpieza casera botellas acero"],
    "Guía química práctica corrigiendo un mito viral de limpieza."
  ),
  info(
    "accesorios-repuestos-termos",
    "pastillas-protesis-dentales-limpiar-termo-seguro",
    "limpiar termo con pastillas protesis dentales funciona",
    "Limpiar un Termo con Pastillas para Prótesis Dentales: ¿Es Seguro?",
    "Análisis de ingredientes (persulfatos y oxígeno activo), eficacia real en manchas difíciles de café/té y precauciones de enjuague frente a pastillas específicas como Bottle Bright.",
    ["Bottle Bright Pastillas Limpiadoras", "OXO Good Grips Cepillo"],
    ["corega limpiar botella termica", "pastillas efervescentes acero inoxidable", "truco limpiar termo fondo"],
    "Consulta de tendencia en foros y Google Trends."
  ),
  info(
    "accesorios-repuestos-termos",
    "por-que-nunca-usar-lejia-cloro-termo-acero-inoxidable",
    "se puede usar lejia cloro limpiar termo acero inoxidable",
    "Por Qué Nunca Debes Usar Lejía (Cloro) en un Termo de Acero",
    "Explicación química de la corrosión por picadura (pitting) que destruye la capa pasiva de óxido de cromo del acero 18/8 y arruina las soldaduras y gomas.",
    ["Bottle Bright Sin Cloro", "Acido Citrico Alimentario"],
    ["cloro oxida acero inoxidable", "desinfectar termo sin lejia", "pitting corrosion acero 304"],
    "Guía preventiva de química doméstica imprescindible."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-limpiar-sorbetes-pajitas-internas-vasos-termicos",
    "como limpiar pajitas sorbetes botellas termicas por dentro",
    "Cómo Limpiar Sorbetes y Pajitas Internas sin Dañar la Silicona",
    "Técnica correcta con cepillos cilíndricos de nailon, remojo en agua jabonosa caliente y secado vertical para evitar biofilm invisible dentro del tubo.",
    ["Cepillos Limpieza Pajitas", "Pack Pajitas Repuesto Tritan"],
    ["limpiar pajita botella agua", "suciedad dentro sorbete termo", "desinfectar pajitas reutilizables"],
    "Tutorial práctico de higiene de pajitas y boquillas."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-desarmar-colocar-juntas-silicona-tapas-hermeticas",
    "como desmontar poner goma silicona tapa termo sin fugas",
    "Cómo Desarmar y Volver a Colocar las Juntas de Silicona sin Fugas",
    "Guía ilustrada de extracción con utensilio no cortante, orientación del labio biselado de la junta y prueba de sellado en tapas Owala, Contigo, Hydro Flask y Kambukka.",
    ["Juntas Silicona Repuesto", "OXO Limpiador Ranuras"],
    ["poner goma tapa termo al reves", "sacar anillo silicona hydro flask", "desmontar tapa contigo autoseal"],
    "Guía práctica de mantenimiento mecánico de tapas."
  ),
  info(
    "accesorios-repuestos-termos",
    "cada-cuanto-lavar-botella-agua-reutilizable-biofilm",
    "cada cuanto tiempo lavar botella de agua reutilizable",
    "Cada Cuánto Tiempo Lavar tu Botella de Agua Según Microbiología",
    "Cuántas UFC bacterianas se acumulan en boquillas tras 24, 48 y 72 horas sin lavar con jabón, rutina diaria de 30 segundos y lavado profundo semanal.",
    ["OXO Good Grips Set Limpieza", "Escurridor Vertical Botellas"],
    ["bacterias en botellas reutilizables", "frecuencia lavado termo agua", "biofilm botella deportiva"],
    "Artículo divulgativo basado en estudios microbiológicos."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-secar-rapido-botella-termica-boca-estrecha",
    "como secar por dentro botella termica boca estrecha",
    "Cómo Secar Rápido una Botella Térmica de Boca Estrecha sin Olor",
    "Por qué secar boca abajo sobre una encimera plana atrapa el vapor dentro y cómo lograr ventilación cruzada con escurridores elevados o papel absorbente.",
    ["Escurridor Vertical Botellas", "24Bottles Clima"],
    ["botella no se seca por dentro", "guardar termo destapado", "evitar humedad botella agua"],
    "Solución práctica al principal causante de mal olor."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-quitar-sarro-cal-blanca-fondo-termo-acero",
    "como quitar cal manchas blancas fondo termo acero",
    "Cómo Eliminar el Sarro y Manchas Blancas de Cal del Fondo del Termo",
    "Qué son los depósitos minerales de calcio y magnesio en aguas duras y cómo disolverlos en 15 minutos usando ácido cítrico alimentario o vinagre templado.",
    ["Acido Citrico Alimentario", "OXO Good Grips Cepillo"],
    ["manchas blancas dentro botella acero", "quitar cal termo agua", "sarro acero inoxidable solucion"],
    "Tutorial de mantenimiento para zonas de agua dura."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-desinfectar-botella-termica-despues-enfermedad",
    "como desinfectar botella agua despues gripe gastroenteritis",
    "Cómo Desinfectar tu Botella Térmica Tras una Gripe o Infección",
    "Protocolo seguro con agua a 75–85 °C, jabón enzimático, peróxido de hidrógeno al 3% en boquillas y renovación de pajitas de silicona sin usar cloro.",
    ["Bottle Bright Pastillas", "Pajitas Repuesto Silicona"],
    ["desinfectar termo virus bacterias", "limpiar boquilla despues enfermo", "higiene botella agua"],
    "Guía práctica de salud e higiene doméstica."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-recuperar-junta-silicona-huele-mal-horno",
    "quitar olor goma silicona termo truco horno bicarbonato",
    "Cómo Quitar el Olor Impregnado de una Junta de Silicona (o Cuándo Cambiarla)",
    "Por qué la silicona absorbe aceites esenciales de café, jabón perfumado y sopas, cómo hervirla en solución de bicarbonato y señales de que debes reemplazarla.",
    ["Juntas Silicona Repuesto Termo", "Bicarbonato Sodio Alimentario"],
    ["goma termo sabe a jabon", "hervir silicona quitar olor", "cuanto dura junta silicona termo"],
    "Truco especializado de mantenimiento para siliconas."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-medir-rosca-boca-botella-tapas-compatibles",
    "como medir boca rosca botella termica tapa compatible",
    "Cómo Medir la Boca y Rosca de tu Botella para Acertar con Tapas",
    "Guía con regla o calibre (diámetro interior, exterior y paso de rosca) con tabla de compatibilidad cruzada entre Hydro Flask, Simple Modern, Iron Flask y Takeya.",
    ["Hydro Flask Flex Straw Cap", "Tapa Repuesto Boca Ancha 58 mm"],
    ["tapas compatibles hydro flask iron flask", "medida boca ancha 58 mm", "rosca universal botellas termicas"],
    "Guía técnica de compatibilidad cruzada entre marcas."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-medir-base-botella-comprar-bota-silicona",
    "que medida bota silicona necesita mi botella termica",
    "Cómo Elegir la Talla Exacta de Bota de Silicona (7,5 cm vs 9 cm)",
    "Tabla de diámetros de base exactos para Stanley Quencher, Owala FreeSip 24/32/40 oz, Hydro Flask y YETI para que la funda ajuste sin salirse ni quedar pequeña.",
    ["Bota Silicona 7.5 cm", "Bota Silicona 9 cm"],
    ["talla bota silicona stanley 40 oz", "diametro base owala 32 oz", "medida protector base hydro flask"],
    "Guía de tallas para comprar botas de silicona sin devoluciones."
  ),
  info(
    "accesorios-repuestos-termos",
    "errores-guardar-termos-armario-meses-olor",
    "como guardar termos mucho tiempo sin que cojan olor",
    "Errores al Guardar Termos Durante Meses (Por Qué Jamás Cerrarlos)",
    "El almacenamiento correcto destapado, cómo organizar tapas en cestas ventiladas y por qué una sola gota atrapada genera olor rancio en 48 horas.",
    ["Escurridor Vertical Botellas", "Organizador Horizontal Botellas Cocina"],
    ["guardar botella cerrada malo", "organizar termos armario cocina", "evitar olor termo guardado"],
    "Guía práctica de almacenamiento doméstico."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-quitar-sabor-jabon-lavavajillas-botella-silicona",
    "por que mi botella termica sabe a jabon lavavajillas",
    "Por Qué tu Botella o Pajita Sabe a Jabón de Lavavajillas y Solución",
    "Por qué las pastillas perfumadas de lavavajillas se fijan a la silicona porosa de juntas y boquillas, y baño de ácido cítrico/vinagre para neutralizar el regusto.",
    ["Juntas Silicona Repuesto", "Jabon Neutro Sin Perfume"],
    ["silicona sabe a detergente", "quitar sabor jabon pajita", "lavar botellas sin perfume"],
    "Solución a un problema cotidiano muy consultado."
  ),
  info(
    "accesorios-repuestos-termos",
    "capuchones-cubre-pajita-straw-toppers-higiene",
    "para que sirven capuchones cubre pajita silicona higiene",
    "Capuchones Cubre-Pajita (Straw Toppers): ¿Moda o Higiene Real?",
    "Cuándo resultan realmente útiles frente a polvo, insectos y salpicaduras en exteriores, qué diámetro elegir (8 mm vs 10 mm para Stanley) y cómo lavarlos.",
    ["Straw Toppers Silicona 10 mm Stanley", "Pack Pajitas Tritan 40 oz"],
    ["tapa pajita stanley 10 mm", "cubre sorbete silicona medidas", "proteger pajita polvo insectos"],
    "Guía práctica sobre un accesorio viral de Amazon."
  ),
  info(
    "accesorios-repuestos-termos",
    "como-reemplazar-boton-resorte-tapa-owala-contigo",
    "arreglar boton roto tapa owala freesip contigo",
    "Cómo Cambiar el Botón o Resorte Roto de una Tapa Owala o Contigo",
    "Tutorial paso a paso para diagnosticar pestañas partidas, sustituir el muelle interno en 5 minutos con kit de repuesto y ahorrar el coste de una botella nueva.",
    ["Kit Boton Repuesto Owala FreeSip", "Tapa Repuesto Contigo West Loop"],
    ["boton owala no cierra", "cambiar muelle tapa botella", "reparar tapa termos"],
    "Tutorial de reparación práctica paso a paso."
  ),
  info(
    "accesorios-repuestos-termos",
    "checklist-mantenimiento-mensual-termos-botellas",
    "mantenimiento mensual termo botella termica checklist",
    "Checklist de Mantenimiento Mensual para que tu Termo Dure 10 Años",
    "Rutina en 5 pasos (inspección de juntas, desincrustación, limpieza de roscas, test de vacío y revisión de base) para conservar rendimiento térmico como el primer día.",
    ["OXO Good Grips Set Limpieza", "Bottle Bright Pastillas"],
    ["cuidar botella acero inoxidable", "alargar vida util termo", "revision juntas termo"],
    "Guía integral de cuidado y longevidad."
  ),
];

// Verify raw counts
const clusters = [...new Set(RAW_ITEMS.map((i) => i.cluster))];
if (RAW_ITEMS.length !== 320) {
  throw new Error(`Expected 320 raw items, got ${RAW_ITEMS.length}`);
}

// Assign Day-1 indexed (64 = 8 per cluster: 5 tx including all requiresImage=true + 3 info)
// and Vault (256 = 64/month across 120 days in Round-Robin)
const day1Items = [];
const vaultByClusterTx = new Map();
const vaultByClusterInfo = new Map();

for (const cluster of clusters) {
  const cTx = RAW_ITEMS.filter((i) => i.cluster === cluster && i.type === "transactional");
  const cInfo = RAW_ITEMS.filter((i) => i.cluster === cluster && i.type === "informational");

  // Day-1 TX: all requiresImage=true first, then top-ranking/single-product until 5
  const imgTx = cTx.filter((i) => i.requiresImage);
  const nonImgTx = cTx.filter((i) => !i.requiresImage);
  const pickedTx = [...imgTx, ...nonImgTx.slice(0, Math.max(0, 5 - imgTx.length))];
  const pickedTxSet = new Set(pickedTx.map((i) => i.slug));
  const remTx = cTx.filter((i) => !pickedTxSet.has(i.slug));

  const pickedInfo = cInfo.slice(0, 3);
  const remInfo = cInfo.slice(3);

  for (const it of [...pickedTx, ...pickedInfo]) {
    day1Items.push({ ...it, seoStatus: "indexed", releaseAt: LAUNCH_DATE });
  }

  vaultByClusterTx.set(cluster, remTx);
  vaultByClusterInfo.set(cluster, remInfo);
}

// Build strict Round-Robin queue for the 256 vault items alternating TX & INFO across all 8 clusters
const vaultQueue = [];
let pickTxTurn = true;
let clusterCursor = 0;
while (vaultQueue.length < 256) {
  let picked = null;
  for (let attempts = 0; attempts < clusters.length * 2; attempts++) {
    const c = clusters[clusterCursor % clusters.length];
    clusterCursor++;
    const map = pickTxTurn ? vaultByClusterTx : vaultByClusterInfo;
    const altMap = pickTxTurn ? vaultByClusterInfo : vaultByClusterTx;
    if ((map.get(c) || []).length > 0) {
      picked = map.get(c).shift();
      pickTxTurn = !pickTxTurn;
      break;
    } else if ((altMap.get(c) || []).length > 0) {
      picked = altMap.get(c).shift();
      pickTxTurn = !pickTxTurn;
      break;
    }
  }
  if (!picked) break;
  vaultQueue.push(picked);
}

// Distribute 256 vault items across 120 days (64 per 30-day block = exact 20%/month, ~2.13/day: 2/day + 4 days of 3)
const vaultItems = [];
let vIdx = 0;
for (let month = 0; month < 4; month++) {
  // 64 items across 30 days: days 0..29 -> 2/day = 60, plus +1 on days 3, 11, 19, 27
  for (let d = 0; d < 30; d++) {
    const dayOffset = month * 30 + d + 1;
    const releaseAt = addDays(LAUNCH_DATE, dayOffset);
    const quota = d === 3 || d === 11 || d === 19 || d === 27 ? 3 : 2;
    for (let q = 0; q < quota && vIdx < vaultQueue.length; q++) {
      vaultItems.push({
        ...vaultQueue[vIdx++],
        seoStatus: "vault",
        releaseAt,
      });
    }
  }
}

const combined = [...day1Items, ...vaultItems];

// Compute relatedClusterSlugs strictly pointing ONLY to items with releaseAt <= self.releaseAt
const finalPlan = combined.map((item, idx) => {
  const eligibleSameCluster = combined.filter(
    (other) =>
      other.slug !== item.slug &&
      other.cluster === item.cluster &&
      other.releaseAt <= item.releaseAt
  );
  // Prioritize Day-1 top-rankings, opposite funnel type (info <-> tx), and newest already-published
  const ranked = [...eligibleSameCluster].sort((a, b) => {
    const aScore =
      (a.seoStatus === "indexed" ? 4 : 0) +
      (a.transactionalSubtype === "top-ranking" ? 3 : 0) +
      (a.type !== item.type ? 2 : 0) +
      (a.requiresImage ? 1 : 0);
    const bScore =
      (b.seoStatus === "indexed" ? 4 : 0) +
      (b.transactionalSubtype === "top-ranking" ? 3 : 0) +
      (b.type !== item.type ? 2 : 0) +
      (b.requiresImage ? 1 : 0);
    return bScore - aScore;
  });

  const relatedClusterSlugs = ranked.slice(0, 4).map((r) => r.slug);

  return {
    id: idx + 1,
    type: item.type,
    transactionalSubtype: item.transactionalSubtype,
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs,
    amazonBrandsModels: item.amazonBrandsModels,
    targetWords: item.targetWords,
    minWords: item.minWords,
    requiresImage: item.requiresImage,
    uniqueVisualBrief: item.uniqueVisualBrief,
    seoStatus: item.seoStatus,
    releaseAt: item.releaseAt,
    status: "pending",
  };
});

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
const compact = "[\n" + finalPlan.map((p) => JSON.stringify(p)).join(",\n") + "\n]\n";
fs.writeFileSync(OUT_PATH, compact, "utf8");
console.log(`Generated ${OUT_PATH} with ${finalPlan.length} entries.`);
