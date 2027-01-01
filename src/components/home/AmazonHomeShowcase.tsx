"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  pickBestLiveItem,
  type AmazonLiveItem,
} from "@/lib/amazon-creators-client";

interface FlagshipProduct {
  id: string;
  badge: string;
  name: string;
  subtitle: string;
  specs: string[];
  articleSlug: string;
  queryES: string;
  queryUS: string;
}

const FLAGSHIP_PRODUCTS: FlagshipProduct[] = [
  {
    id: "stanley-quencher-h20",
    badge: "Tumbler Viral · 48 h Frío",
    name: "Stanley Quencher H2.0 FlowState (1,18 L)",
    subtitle: "Base de 7,5 cm para posavasos de coche y acero reciclado 18/8",
    specs: ["1,18 L (40 oz)", "48 h hielo", "Posavasos coche"],
    articleSlug: "stanley-quencher-h20-flowstate-analisis-opiniones",
    queryES: "Stanley Quencher H2.0 FlowState vaso termico 1.2L",
    queryUS: "Stanley Quencher H2.0 FlowState tumbler 40 oz",
  },
  {
    id: "owala-freesip",
    badge: "Botella 100% Antifugas",
    name: "Owala FreeSip Acero Inoxidable",
    subtitle: "Doble boquilla patentada (sorbete + trago) hermética para mochila",
    specs: ["710 / 946 ml", "24 h frío", "Cierre estanco"],
    articleSlug: "owala-freesip-analisis-opiniones",
    queryES: "Owala FreeSip botella termica acero inoxidable",
    queryUS: "Owala FreeSip insulated stainless steel water bottle",
  },
  {
    id: "zojirushi-smsd",
    badge: "Café Extremo · 205 g",
    name: "Zojirushi SM-SD One-Touch (480 ml)",
    subtitle: "Ingeniería japonesa ultraligera con bloqueo antifugas y 12 h calor",
    specs: ["480 ml", "12 h calor", "Solo 205 g"],
    articleSlug: "zojirushi-sm-sd-one-touch-analisis-opiniones",
    queryES: "Zojirushi SM-SD termo cafe acero inoxidable 480 ml",
    queryUS: "Zojirushi stainless steel mug SM-SD48 SM-VA48",
  },
  {
    id: "thermos-stainless-king-food",
    badge: "Comida Caliente · Oficina",
    name: "Thermos Stainless King Food Jar (470 ml)",
    subtitle: "Boca ancha con cuchara plegable y cuenco para sopas y guisos",
    specs: ["470 ml", "9 h calor", "Cuchara incluida"],
    articleSlug: "thermos-stainless-king-food-jar-analisis-opiniones",
    queryES: "Thermos Stainless King termo comida 470 ml cuchara",
    queryUS: "Thermos Stainless King vacuum insulated food jar 16 oz",
  },
];

export default function AmazonHomeShowcase({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [searches, setSearches] = useState<Record<string, AmazonLiveItem[]>>({});
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setSearches({});
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetchAmazonBundle({
      searchQueries: FLAGSHIP_PRODUCTS.map((p) => p.queryES),
      country: "ES",
    })
      .then((res) => {
        if (!cancelled) setSearches(res.searches || {});
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const cards = useMemo(() => {
    return FLAGSHIP_PRODUCTS.map((prod) => ({
      prod,
      live: region === "ES" ? pickBestLiveItem(searches[prod.queryES]) : null,
    }));
  }, [region, searches]);

  const anyLiveFetched = useMemo(() => {
    if (region !== "ES") return null;
    const hit = cards.find((c) => c.live?.price_display && c.live?.fetched_at);
    return hit?.live?.fetched_at ? formatAmazonFetchedAt(hit.live.fetched_at) : null;
  }, [region, cards]);

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/10 bg-[#f6eee9] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#0a2a9c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Selección Estrella en Amazon {region === "ES" ? "España" : "USA / Latam"}
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Los 4 termos referencia del año.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
              Un modelo líder en cada categoría clave —tumbler para coche, botella antifugas,
              termo japonés de café y food jar para comida caliente— verificados con disponibilidad
              directa en Amazon.
            </p>
          </div>
          <Link href="/recomendador-termos/" className="more">
            Comparar los 28 modelos en el recomendador
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ prod, live }) => {
            const isES = region === "ES";
            const imgUrl = isES ? live?.image_large_url || live?.image_medium_url || null : null;
            const hasLivePrice = isES && Boolean(live?.price_display);
            const isOutOfStock = isES && Boolean(live?.is_out_of_stock);
            const inStock = isES && Boolean(live?.in_stock) && !isOutOfStock;

            return (
              <article
                key={prod.id}
                className="flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/14 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="rounded-full bg-[#c8101a]/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {prod.badge}
                    </span>
                    {hasLivePrice && live?.savings_percentage && live.savings_percentage > 0 ? (
                      <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-black text-white">
                        -{live.savings_percentage}%
                      </span>
                    ) : null}
                  </div>

                  {imgUrl && !failedImgs[prod.id] && (
                    <a
                      href={live?.detail_page_url || undefined}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="mt-4 flex h-44 items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3"
                    >
                      <img
                        src={imgUrl}
                        alt={live?.title || prod.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [prod.id]: true }))
                        }
                        className="max-h-36 w-auto object-contain transition-transform duration-300 hover:scale-105"
                      />
                    </a>
                  )}

                  <h3 className="mt-4 text-lg font-black leading-snug text-[#100d0c]">
                    {prod.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#100d0c]/75">
                    {prod.subtitle}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {prod.specs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-lg bg-[#f6eee9] px-2 py-1 font-mono text-[10px] font-bold text-[#100d0c]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-[#100d0c]/10 pt-4">
                  {/* Strict Hybrid Mode: EUR price & stock ONLY in ES when live */}
                  {hasLivePrice && live ? (
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-black text-[#100d0c]">
                          {live.price_display}
                        </span>
                        {live.list_price_display &&
                          live.list_price_display !== live.price_display && (
                            <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                              {live.list_price_display}
                            </span>
                          )}
                      </div>
                      {isOutOfStock ? (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                          Sin stock
                        </span>
                      ) : inStock ? (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                          ✓ En stock
                        </span>
                      ) : null}
                    </div>
                  ) : loading && isES ? (
                    <div className="h-6 w-24 animate-pulse rounded-full bg-[#ece0d8]" />
                  ) : null}

                  <AmazonButton
                    queryES={prod.queryES}
                    queryUS={prod.queryUS}
                    asinES={live?.asin}
                    directUrlES={isES ? live?.detail_page_url : null}
                    regionOverride={region}
                    compact
                    label={
                      hasLivePrice
                        ? "Ver oferta en Amazon.es"
                        : isES
                          ? "Ver en Amazon España"
                          : "Ver en Amazon USA / Latam"
                    }
                    className="w-full"
                  />

                  {publishedSet.has(prod.articleSlug) && (
                    <Link
                      href={`/${prod.articleSlug}/`}
                      className="block text-center text-xs font-bold text-[#0a2a9c] underline hover:text-[#c8101a]"
                    >
                      Leer análisis completo →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {anyLiveFetched && (
          <p className="mt-6 font-mono text-[11px] text-[#100d0c]/60">
            * Precios y disponibilidad en Amazon España consultados el {anyLiveFetched}. Los
            precios y la disponibilidad pueden variar en Amazon.es.
          </p>
        )}
      </div>
    </section>
  );
}
