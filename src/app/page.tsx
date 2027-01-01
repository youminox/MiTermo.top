import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelThermosScrollFilm from "@/components/home/RavelThermosScrollFilm";
import RavelThermosShowcaseSection from "@/components/home/RavelThermosShowcaseSection";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import ThermosRecommender from "@/components/ThermosRecommender";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Termos, Botellas Térmicas, Recomendador y Comparativas Amazon`,
  description:
    "Guía especializada en español sobre termos, botellas térmicas y recipientes reutilizables. Recomendador interactivo por capacidad, horas de frío/calor, material y dimensiones; limpieza y comparativas de Stanley, YETI, Thermos, Hydro Flask, Contigo y Owala en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Termos, Botellas Térmicas y Comparativas Amazon`,
    description:
      "Encuentra el termo o botella térmica ideal para estudio, oficina, deporte o viajes con nuestro recomendador y comparativas verificadas.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué marca de termo conserva mejor la temperatura: Stanley, YETI, Thermos, Hydro Flask, Owala o Zojirushi?",
    a: "Depende del formato. Para calor extremo en tazas compactas lidera Zojirushi; para termos clásicos de 1 L para montaña o mate destacan Stanley Classic y Thermos Stainless King; para botellas deportivas antifugas de uso diario arrasan Owala FreeSip y Hydro Flask; y en resistencia a golpes sobresale YETI Rambler.",
  },
  {
    q: "¿Los vasos Stanley Quencher son 100% herméticos para llevar tumbados en la mochila?",
    a: "No. El Stanley Quencher H2.0 FlowState está diseñado para escritorio y posavasos de coche, y su tapa con pajita es resistente a salpicaduras pero puede gotear si se tumba. Si buscas ese formato con cierre 100% hermético, conviene elegir el Stanley Quencher ProTour Flip Straw, un BrüMate Era o una botella Owala FreeSip.",
  },
  {
    q: "¿Es peligroso el punto de soldadura con plomo que se menciona en redes sociales sobre termos al vacío?",
    a: "Muchos termos de doble pared sellan el micro-orificio inferior de extracción de aire con un pequeño pellet de soldadura encapsulado bajo una placa soldada de acero inoxidable. En uso normal jamás entra en contacto con la bebida ni con las manos; solo habría riesgo si un golpe extremo arrancara por completo el disco inferior de la base.",
  },
  {
    q: "¿Cómo quitar definitivamente el mal olor o el moho negro de un termo o botella térmica?",
    a: "El 90% del mal olor se acumula en las juntas y anillos de silicona de la tapa, no en el cuerpo de acero. Desmonta todas las gomas de la tapa, sumérgelas en agua caliente con bicarbonato de sodio (o pastillas limpiadoras) sin usar lejía (corroe el acero 18/8) y guarda siempre el termo destapado y completamente seco.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Thermal Film (700svh) + Fixed Cap Rail */}
      <RavelThermosScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Thermal Thread */}
      <RavelThermosShowcaseSection />

      {/* 3. Interactive Thermos & Insulated Bottle Recommender */}
      <ThermosRecommender publishedSlugs={publishedSlugs} />

      {/* 3b. Live Amazon España Flagship Thermos Showcase */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los 20 análisis comerciales clave de nuestra guía: rankings pilares y pruebas
                  técnicas de los modelos más vendidos de Stanley, Owala, YETI, Hydro Flask,
                  Contigo, Thermos, Zojirushi y accesorios compatibles en Amazon.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Comparativa"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic Silos / Clusters */}
      <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
              Arquitectura Especializada · 8 Categorías
            </span>
            <h2 className="ravel-h mt-3 text-4xl sm:text-6xl">
              Explora por tipo de termo.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/78">
              Navega directamente por cada especialidad: botellas deportivas, vasos tumbler, café
              antifugas, termos clásicos y de mate, comida caliente, escolares y repuestos.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => {
              const count = countByCluster.get(c.id) || 0;
              return (
                <Link
                  key={c.id}
                  href={`/categoria/${c.id}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl" aria-hidden="true">
                        {c.icon}
                      </span>
                      <span className="rounded-full bg-[#ece0d8] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#100d0c]">
                        {count} guías
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#100d0c]/72">{c.tagline}</p>
                  </div>
                  <p className="mt-4 text-xs font-black text-[#c8101a]">Explorar categoría →</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Informational Guides & Google Trends Section (0 images, typographic editorial cards) */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                  Conservación, Materiales y Limpieza
                </span>
                <h2 className="ravel-h mt-3 text-4xl sm:text-6xl">
                  Guías prácticas y tendencias.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/78">
                  Respuestas directas a las consultas más buscadas en Google sobre acero 18/8 vs
                  18/10, eliminación de moho en juntas de silicona, seguridad alimentaria, avión y
                  pérdida de vacío.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver todas las guías
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  data-reveal=""
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0a2a9c]/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="rounded-full bg-[#0a2a9c]/10 px-2.5 py-0.5 font-bold uppercase text-[#0a2a9c]">
                        Guía Técnica
                      </span>
                      <span className="text-[#100d0c]/55">{item.readTime}</span>
                    </div>
                    <h3 className="mt-3 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#0a2a9c]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/72">
                      {item.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-black text-[#100d0c] group-hover:text-[#c8101a]">
                    Leer guía →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. E-E-A-T Editorial Methodology & Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              Cómo Investigamos y Evaluamos
            </span>
            <h2 className="ravel-h text-4xl sm:text-5xl">
              Datos medibles. Cero humo.
            </h2>
            <p className="text-base leading-relaxed text-[#100d0c]/82">
              En <strong>{SITE_DOMAIN}</strong> contrastamos las horas térmicas declaradas por
              cada fabricante frente a factores físicos reales: tipo de tapa (donde escapa hasta el
              75% del calor), diámetro exacto de base para posavasos (≤ 7,6 cm), peso lleno en
              mochila, facilidad de desmontaje de siliconas y disponibilidad de repuestos en Amazon
              España y USA/Latam.
            </p>
            <div className="pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Conocer nuestra metodología editorial
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQS.map((faq, i) => (
              <details
                key={i}
                open={i === 0}
                className="group rounded-2xl border border-[#100d0c]/12 bg-white p-5 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c]">
                  <span>{faq.q}</span>
                  <span className="font-mono text-xl text-[#c8101a] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/80">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
