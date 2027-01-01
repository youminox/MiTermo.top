import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonLiveComparisonBlock from "@/components/AmazonLiveComparisonBlock";
import AmazonButton from "@/components/AmazonButton";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData, type ArticleTable } from "@/lib/types";

const STATIC_PRICE_HEADER_RE = /precio|rango\s+de\s+precio|coste\s+aproximado/i;

function stripStaticPriceColumns(table: ArticleTable): ArticleTable {
  if (!table?.headers?.length) return table;
  const keepIndices = table.headers
    .map((h, i) => (STATIC_PRICE_HEADER_RE.test(h) ? -1 : i))
    .filter((i) => i !== -1);
  if (keepIndices.length === table.headers.length || keepIndices.length === 0) {
    return table;
  }
  return {
    ...table,
    headers: keepIndices.map((i) => table.headers[i]),
    rows: table.rows.map((row) => keepIndices.map((i) => row[i] ?? "")),
  };
}

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const isTx = article.type === "transactional";
  const hasPhoto = isTx && article.requiresImage && Boolean(article.image);
  const cleanComparisonTable = article.comparisonTable
    ? stripStaticPriceColumns(article.comparisonTable)
    : undefined;

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (isTx && article.products?.length) {
    tocItems.push({
      id: "productos-analizados",
      label:
        article.transactionalSubtype === "single-product"
          ? "Ficha técnica y alternativas en Amazon"
          : "Modelos reales analizados en Amazon",
    });
  }
  article.sections.forEach((sec, idx) => {
    const id = sec.id || slugifyId(sec.heading, idx);
    tocItems.push({ id, label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.name,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: cluster ? 3 : 2,
          name: article.title,
          item: `${SITE_URL}/${article.slug}/`,
        },
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      mainEntityOfPage: `${SITE_URL}/${article.slug}/`,
      ...(hasPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: LEGAL_OWNER.shortName,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (isTx && article.products && article.products.length >= 2) {
    graph.push({
      "@type": "ItemList",
      name: article.title,
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  const schemaJson = { "@context": "https://schema.org", "@graph": graph };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />

      <article className="pb-24 pt-28 sm:pt-32">
        <div className="wrap max-w-5xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Ruta de navegación"
            className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-[#100d0c]/65"
          >
            <Link href="/" className="hover:text-[#c8101a]">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            {cluster && (
              <>
                <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#c8101a]">
                  {cluster.shortName}
                </Link>
                <span aria-hidden="true">/</span>
              </>
            )}
            <span className="truncate text-[#100d0c]">{article.title}</span>
          </nav>

          {/* Vault Banner if previewed before releaseAt */}
          {!isPublished && (
            <div className="mb-6 rounded-2xl border border-amber-700/30 bg-amber-50 px-5 py-3 text-xs font-bold text-amber-950">
              Publicación programada en bóveda ISR para liberación automática el {article.releaseAt}{" "}
              (actualmente <code>noindex, follow</code>).
            </div>
          )}

          {/* Header Variant A (With Verified <100 KB WebP Photo) vs Variant B (Typographic Editorial Header) */}
          {hasPhoto && article.image ? (
            <header className="overflow-hidden rounded-[2.25rem] border border-[#100d0c]/15 bg-white shadow-sm">
              <div className="grid items-center gap-6 md:grid-cols-12">
                <div className="min-w-0 space-y-4 p-7 sm:p-10 md:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#c8101a] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      {article.transactionalSubtype
                        ? SUBTYPE_LABELS[article.transactionalSubtype]
                        : "Comparativa"}
                    </span>
                    {cluster && (
                      <Link
                        href={`/categoria/${cluster.id}/`}
                        className="rounded-full bg-[#ece0d8] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#100d0c] hover:bg-[#100d0c] hover:text-white"
                      >
                        {cluster.shortName}
                      </Link>
                    )}
                    <span className="font-mono text-[11px] text-[#100d0c]/60">
                      {article.readTime}
                    </span>
                  </div>

                  <h1 className="text-3xl font-black leading-[1.03] tracking-[-0.04em] text-[#100d0c] sm:text-5xl">
                    {article.title}
                  </h1>
                  <p className="text-base leading-relaxed text-[#100d0c]/80">
                    {article.metaDescription}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-[#100d0c]/60">
                    <span>Actualizado: {article.updatedAt}</span>
                    <span>·</span>
                    <Link href="/carlos-eden-lingan-borja/" className="underline hover:text-[#c8101a]">
                      Equipo Editorial {SITE_DOMAIN}
                    </Link>
                  </div>
                </div>

                <div className="min-w-0 h-full min-h-[260px] bg-[#e0d4ce] md:col-span-5">
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </header>
          ) : (
            <header className="relative overflow-hidden rounded-[2.25rem] border border-[#100d0c]/15 bg-[#100d0c] p-7 text-[#ece0d8] shadow-lg sm:p-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#c8101a]/20 blur-3xl"
              />
              <div className="relative z-10 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white ${
                      isTx ? "bg-[#c8101a]" : "bg-[#0a2a9c]"
                    }`}
                  >
                    {article.transactionalSubtype
                      ? SUBTYPE_LABELS[article.transactionalSubtype]
                      : "Guía Técnica & Tendencias"}
                  </span>
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold uppercase text-[#ece0d8] hover:border-[#c8101a]"
                    >
                      {cluster.shortName}
                    </Link>
                  )}
                  <span className="font-mono text-[11px] text-[#ece0d8]/70">
                    {article.readTime}
                  </span>
                </div>

                <h1 className="text-3xl font-black leading-[1.03] tracking-[-0.04em] text-white sm:text-5xl">
                  {article.title}
                </h1>
                <p className="max-w-3xl text-base leading-relaxed text-[#ece0d8]/82">
                  {article.metaDescription}
                </p>

                {article.thermosSpecBadge && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {Object.values(article.thermosSpecBadge)
                      .filter(Boolean)
                      .map((badge) => (
                        <span
                          key={badge}
                          className="rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 font-mono text-xs font-bold text-white"
                        >
                          {badge}
                        </span>
                      ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-[#ece0d8]/65">
                  <span>Publicación: {article.publishedAt}</span>
                  <span>·</span>
                  <Link href="/carlos-eden-lingan-borja/" className="underline hover:text-white">
                    Responsable editorial: {LEGAL_OWNER.shortName}
                  </Link>
                </div>
              </div>
            </header>
          )}

          {/* Affiliate Transparency Notice */}
          <p className="mt-5 rounded-2xl border border-[#100d0c]/12 bg-[#f6eee9] px-5 py-3 text-xs leading-relaxed text-[#100d0c]/75">
            <strong>Transparencia de afiliados:</strong> Esta guía incluye enlaces hacia Amazon
            España y Amazon USA/Latam (<code>rel=&quot;nofollow sponsored&quot;</code>). Si compras
            a través de ellos, {SITE_DOMAIN} puede recibir una comisión sin coste adicional para ti.
            Consulta nuestra{" "}
            <Link href="/sobre-nosotros/" className="font-bold underline hover:text-[#c8101a]">
              metodología de evaluación
            </Link>
            .
          </p>

          {/* Direct Answer / Quick Verdict Box (Featured Snippets & Retention) */}
          <section className="mt-7 rounded-[1.75rem] border-l-4 border-[#c8101a] bg-white p-6 shadow-sm sm:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              {isTx ? "Veredicto Rápido y Clave de Compra" : "Respuesta Directa y Puntos Clave"}
            </p>
            <p className="mt-3 text-[17px] leading-relaxed font-semibold text-[#100d0c]">
              {article.directAnswer}
            </p>
            {isTx && article.products?.[0] && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
                <span className="text-sm font-black text-[#100d0c]">
                  Destacado: {article.products[0].name}
                </span>
                <AmazonButton
                  queryES={article.products[0].queryES}
                  queryUS={article.products[0].queryUS}
                  compact
                  label="Comprobar precio en Amazon"
                />
              </div>
            )}
          </section>

          {/* Table of Contents (Jump Links) */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Tabla de contenidos"
              className="mt-7 rounded-[1.5rem] border border-[#100d0c]/12 bg-[#f6eee9] p-5 sm:p-6"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                Índice de contenidos
              </p>
              <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                {tocItems.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex items-baseline gap-2 font-bold text-[#100d0c]/85 hover:text-[#c8101a]"
                    >
                      <span className="font-mono text-xs text-[#c8101a]">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Above-the-fold Master Comparison Table (Strict Hybrid Mode: no static price columns) */}
          {cleanComparisonTable && cleanComparisonTable.rows.length > 0 && (
            <section id="tabla-comparativa" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                {cleanComparisonTable.caption || "Tabla comparativa técnica"}
              </h2>
              <div className="mt-4 overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/15 bg-white shadow-sm">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead className="bg-[#100d0c] text-[#ece0d8]">
                    <tr>
                      {cleanComparisonTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#100d0c]/10">
                    {cleanComparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#f6eee9]/70">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3.5 ${
                              cIdx === 0 ? "font-black text-[#100d0c]" : "text-[#100d0c]/85"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Transactional Products Showcase (Top Position for Commercial Intent, Live Amazon Creators ES) */}
          {isTx && article.products && article.products.length > 0 && (
            <div className="mt-12">
              <AmazonLiveComparisonBlock
                sectionId="productos-analizados"
                heading={
                  article.transactionalSubtype === "single-product"
                    ? "Análisis técnico del modelo y alternativas reales en Amazon"
                    : "Los modelos analizados al detalle"
                }
                products={article.products}
              />
            </div>
          )}

          {/* Editorial Body Sections */}
          <div className="mt-12 space-y-10">
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section
                  key={secId}
                  id={secId}
                  data-reveal=""
                  className="scroll-mt-24 space-y-4 rounded-[1.75rem] border border-[#100d0c]/10 bg-white p-6 shadow-sm sm:p-8"
                >
                  {sec.level === 3 ? (
                    <h3 className="text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                      {sec.heading}
                    </h2>
                  )}

                  {(sec.paragraphs || []).map((p, pIdx) => (
                    <p key={pIdx} className="text-[17px] leading-[1.68] text-[#100d0c]/88">
                      {p}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 pl-1">
                      {sec.bullets.map((b, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-[16px] leading-relaxed text-[#100d0c]/88"
                        >
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#c8101a]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-2xl border border-[#0a2a9c]/20 bg-[#0a2a9c]/[0.05] p-5">
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#100d0c]/88">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (() => {
                    const cleanSecTable = stripStaticPriceColumns(sec.table);
                    return (
                      <div className="mt-4 overflow-x-auto rounded-2xl border border-[#100d0c]/15">
                        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                          <thead className="bg-[#100d0c] text-[#ece0d8]">
                            <tr>
                              {cleanSecTable.headers.map((h) => (
                                <th key={h} className="px-4 py-3 font-mono text-xs font-bold uppercase">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#100d0c]/10 bg-white">
                            {cleanSecTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-[#f6eee9]/60">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-3 ${
                                      cIdx === 0 ? "font-bold text-[#100d0c]" : "text-[#100d0c]/82"
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </section>
              );
            })}
          </div>

          {/* Contextual Amazon Product Card for Informational Articles */}
          {!isTx && article.products && article.products.length > 0 && (
            <div className="mt-12 space-y-4">
              <div className="flex justify-end">
                <Link
                  href="/recomendador-termos/"
                  className="text-sm font-black text-[#0a2a9c] underline hover:text-[#c8101a]"
                >
                  Abrir recomendador interactivo →
                </Link>
              </div>
              <AmazonLiveComparisonBlock
                eyebrow="Recomendación Práctica en Amazon"
                heading="Producto recomendado para esta guía"
                products={article.products}
              />
            </div>
          )}

          {/* Buyers Guide Block */}
          {article.buyersGuide && (
            <section
              id="guia-compra"
              className="mt-12 scroll-mt-24 space-y-4 rounded-[2rem] border border-[#100d0c]/15 bg-[#f6eee9] p-7 sm:p-9"
            >
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                Criterios Técnicos de Compra
              </span>
              <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                {article.buyersGuide.heading}
              </h2>
              {article.buyersGuide.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[16px] leading-[1.68] text-[#100d0c]/88">
                  {p}
                </p>
              ))}
            </section>
          )}

          {/* FAQs Accordion */}
          {article.faqs && article.faqs.length > 0 && (
            <section id="preguntas-frecuentes" className="mt-12 scroll-mt-24">
              <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                Preguntas frecuentes
              </h2>
              <div className="mt-5 space-y-3">
                {article.faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    open={idx === 0}
                    className="group rounded-2xl border border-[#100d0c]/12 bg-white p-5 shadow-sm"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-black text-[#100d0c] sm:text-lg">
                      <span>{faq.question}</span>
                      <span className="font-mono text-xl text-[#c8101a] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#100d0c]/82">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Author & Recommender Banner */}
          <aside className="mt-12 grid gap-6 rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] p-7 text-[#ece0d8] sm:grid-cols-12 sm:items-center sm:p-9">
            <div className="min-w-0 space-y-2 sm:col-span-8">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                Autoría Verificada · E-E-A-T
              </p>
              <p className="text-xl font-black text-white">
                Revisado por el Equipo Editorial de {SITE_DOMAIN}
              </p>
              <p className="text-sm leading-relaxed text-[#ece0d8]/78">
                Publicación dirigida por{" "}
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="font-bold text-white underline decoration-[#c8101a] underline-offset-4"
                >
                  {LEGAL_OWNER.name}
                </Link>
                . Verificamos especificaciones térmicas, diámetros reales de base y materiales de
                contacto alimentario antes de recomendar cada modelo.
              </p>
            </div>
            <div className="min-w-0 sm:col-span-4 sm:text-right">
              <Link href="/recomendador-termos/" className="btn w-full text-base sm:w-auto">
                Usar recomendador
              </Link>
            </div>
          </aside>

          {/* Dynamic Published Related Articles (0 links to noindex vault) */}
          {related.length > 0 && (
            <section className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                  Guías y comparativas relacionadas
                </h2>
                {cluster && (
                  <Link href={`/categoria/${cluster.id}/`} className="more">
                    Ver todo en {cluster.shortName}
                  </Link>
                )}
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}/`}
                    className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-lg"
                  >
                    <div>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          item.type === "transactional"
                            ? "bg-[#c8101a]/12 text-[#c8101a]"
                            : "bg-[#0a2a9c]/10 text-[#0a2a9c]"
                        }`}
                      >
                        {item.transactionalSubtype
                          ? SUBTYPE_LABELS[item.transactionalSubtype]
                          : "Guía Técnica"}
                      </span>
                      <h3 className="mt-3 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-xs font-black text-[#0a2a9c] group-hover:text-[#c8101a]">
                      Leer guía →
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
