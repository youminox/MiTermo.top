"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  pickBestLiveItem,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading?: string;
  eyebrow?: string;
  sectionId?: string;
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
  eyebrow,
  sectionId,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [loadingLive, setLoadingLive] = useState(false);
  const [itemsByAsin, setItemsByAsin] = useState<Record<string, AmazonLiveItem>>({});
  const [searchesByQuery, setSearchesByQuery] = useState<Record<string, AmazonLiveItem[]>>({});
  const [primaryVariations, setPrimaryVariations] = useState<AmazonVariation[]>([]);
  const [primaryVariationAsin, setPrimaryVariationAsin] = useState<string | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  const querySignature = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES}`).join("::"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setItemsByAsin({});
      setSearchesByQuery({});
      setPrimaryVariations([]);
      setPrimaryVariationAsin(null);
      return;
    }

    let cancelled = false;
    setLoadingLive(true);

    const asins = products
      .map((p) => (p.asinES || "").trim().toUpperCase())
      .filter(Boolean);
    const searchQueries = products
      .filter((p) => !p.asinES)
      .map((p) => p.queryES.trim())
      .filter(Boolean);
    const firstKnownAsin = asins[0] || undefined;

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: firstKnownAsin,
      country: "ES",
    })
      .then(async (bundle) => {
        if (cancelled) return;
        setItemsByAsin(bundle.items || {});
        setSearchesByQuery(bundle.searches || {});

        if (bundle.variations && bundle.variations.length > 0 && firstKnownAsin) {
          setPrimaryVariations(bundle.variations);
          setPrimaryVariationAsin(firstKnownAsin);
        } else {
          // Resolve variations for the first matched product ASIN if not fetched in initial bundle
          const firstProd = products[0];
          const firstResolved = firstProd?.asinES
            ? bundle.items?.[firstProd.asinES.toUpperCase()]
            : pickBestLiveItem(bundle.searches?.[firstProd?.queryES?.trim() || ""]);
          if (firstResolved?.asin) {
            const vRes = await fetchAmazonVariations(firstResolved.asin, "ES");
            if (!cancelled && vRes.variations.length > 1) {
              setPrimaryVariations(vRes.variations);
              setPrimaryVariationAsin(firstResolved.asin);
            }
          }
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingLive(false);
      });

    return () => {
      cancelled = true;
    };
  }, [region, querySignature, products]);

  const resolvedRows = useMemo(() => {
    return products.map((product) => {
      if (region !== "ES") {
        return { product, liveItem: null as AmazonLiveItem | null, searchResults: [] as AmazonLiveItem[] };
      }
      const keyAsin = (product.asinES || "").trim().toUpperCase();
      const searchRes = searchesByQuery[product.queryES.trim()] || [];
      const liveItem = (keyAsin ? itemsByAsin[keyAsin] : null) || pickBestLiveItem(searchRes);
      return { product, liveItem, searchResults: searchRes };
    });
  }, [products, region, itemsByAsin, searchesByQuery]);

  const hasAnyLiveES =
    region === "ES" && resolvedRows.some((r) => Boolean(r.liveItem?.price_display));
  const latestFetchedLabel = useMemo(() => {
    if (!hasAnyLiveES) return null;
    const firstFetched = resolvedRows.find((r) => r.liveItem?.fetched_at)?.liveItem?.fetched_at;
    return formatAmazonFetchedAt(firstFetched);
  }, [hasAnyLiveES, resolvedRows]);

  if (products.length === 0) return null;

  return (
    <section id={sectionId} className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {eyebrow && (
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              {eyebrow}
            </span>
          )}
          {heading && (
            <h2 className="mt-1 text-2xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
              {heading}
            </h2>
          )}
        </div>

        {/* View Toggle: Tarjetas / Tabla Comparativa */}
        {products.length >= 2 && (
          <div
            role="tablist"
            aria-label="Modo de visualización de productos"
            className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/15 bg-[#f6eee9] p-1 text-xs font-bold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-full px-3.5 py-1.5 transition-colors ${
                viewMode === "cards"
                  ? "bg-[#100d0c] text-white"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-full px-3.5 py-1.5 transition-colors ${
                viewMode === "table"
                  ? "bg-[#100d0c] text-white"
                  : "text-[#100d0c]/75 hover:text-[#100d0c]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {resolvedRows.map(({ product, liveItem, searchResults }, idx) => (
            <AmazonProductCard
              key={`${product.name}-${idx}`}
              product={product}
              index={idx}
              region={region}
              liveItem={liveItem}
              searchResults={searchResults}
              initialVariations={
                idx === 0 && primaryVariationAsin && liveItem?.asin === primaryVariationAsin
                  ? primaryVariations
                  : []
              }
              loadingLive={loadingLive}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/15 bg-white shadow-sm">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-[#100d0c] text-[#ece0d8]">
              <tr>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Modelo</th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Ideal para</th>
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                  Especificaciones
                </th>
                {hasAnyLiveES && (
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Amazon.es (EUR)
                  </th>
                )}
                <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase text-right">
                  Oferta
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#100d0c]/10">
              {resolvedRows.map(({ product, liveItem }, idx) => {
                const imgUrl =
                  region === "ES"
                    ? liveItem?.image_medium_url || liveItem?.image_large_url || null
                    : null;
                const showLiveRow = region === "ES" && Boolean(liveItem?.price_display);

                return (
                  <tr key={`${product.name}-${idx}`} className="hover:bg-[#f6eee9]/65">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {imgUrl && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                            <img
                              src={imgUrl}
                              alt={product.name}
                              loading="lazy"
                              className="max-h-11 w-auto object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#c8101a]">
                              #{idx + 1}
                            </span>
                            {product.badge && (
                              <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                                {product.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 font-black text-[#100d0c]">{product.name}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-xs font-semibold text-[#7a4a00]">
                      {product.bestFor}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {(product.keySpecs || []).slice(0, 3).map((spec) => (
                          <span
                            key={spec}
                            className="rounded-lg bg-[#f6eee9] px-2 py-1 font-mono text-[11px] font-bold text-[#100d0c]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </td>

                    {hasAnyLiveES && (
                      <td className="px-4 py-4 whitespace-nowrap">
                        {showLiveRow && liveItem ? (
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-base font-black text-[#100d0c]">
                                {liveItem.price_display}
                              </span>
                              {liveItem.savings_percentage && liveItem.savings_percentage > 0 ? (
                                <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-black text-white">
                                  -{liveItem.savings_percentage}%
                                </span>
                              ) : null}
                            </div>
                            {liveItem.list_price_display &&
                              liveItem.list_price_display !== liveItem.price_display && (
                                <p className="font-mono text-[11px] text-[#100d0c]/45 line-through">
                                  {liveItem.list_price_display}
                                </p>
                              )}
                            {liveItem.is_out_of_stock ? (
                              <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                                Sin stock
                              </span>
                            ) : liveItem.in_stock ? (
                              <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                                ✓ En stock
                              </span>
                            ) : null}
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-[#100d0c]/55">
                            Ver en Amazon.es
                          </span>
                        )}
                      </td>
                    )}

                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      <AmazonButton
                        queryES={product.queryES}
                        queryUS={product.queryUS}
                        asinES={liveItem?.asin || product.asinES}
                        asinUS={product.asinUS}
                        directUrlES={region === "ES" ? liveItem?.detail_page_url : null}
                        regionOverride={region}
                        compact
                        label="Ver en Amazon"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {hasAnyLiveES && latestFetchedLabel && (
        <p className="font-mono text-[11px] text-[#100d0c]/60">
          * Precios y disponibilidad de Amazon España consultados el {latestFetchedLabel}. Los
          precios y la disponibilidad de los productos están sujetos a cambios en Amazon.es.
        </p>
      )}
    </section>
  );
}
