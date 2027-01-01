"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonSearch,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index: number;
  region?: AmazonRegion;
  liveItem?: AmazonLiveItem | null;
  searchResults?: AmazonLiveItem[];
  initialVariations?: AmazonVariation[];
  loadingLive?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem = null,
  searchResults = [],
  initialVariations = [],
  loadingLive = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");
  const [imgFailed, setImgFailed] = useState(false);
  const [variations, setVariations] = useState<AmazonVariation[]>(initialVariations);
  const [loadingVariations, setLoadingVariations] = useState(false);
  const [variationsChecked, setVariationsChecked] = useState(initialVariations.length > 0);
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [oosAlternatives, setOosAlternatives] = useState<AmazonLiveItem[]>([]);
  const [loadingOos, setLoadingOos] = useState(false);

  useEffect(() => {
    if (regionProp) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") setDetectedRegion(custom.detail);
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionProp]);

  const region = regionProp ?? detectedRegion;
  const isES = region === "ES";

  useEffect(() => {
    if (initialVariations.length > 0) {
      setVariations(initialVariations);
      setVariationsChecked(true);
    }
  }, [initialVariations]);

  const selectedVariation =
    isES && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  const activeAsin = isES
    ? selectedVariation?.asin || liveItem?.asin || product.asinES || null
    : null;
  const activeImageUrl = isES
    ? selectedVariation?.image_url || liveItem?.image_large_url || liveItem?.image_medium_url || null
    : null;
  const activePriceDisplay = isES
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isES
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isES
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isES
    ? selectedVariation
      ? selectedVariation.in_stock
      : liveItem?.in_stock ?? false
    : false;
  const activeIsOutOfStock = isES
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : liveItem?.is_out_of_stock ?? false
    : false;
  const activeDirectUrlES = isES
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  // Strict Hybrid Mode: live EUR pricing/stock ONLY when region === "ES" and live data has price_display
  const hasLivePricing = isES && Boolean(activePriceDisplay);
  const fetchedLabel = isES ? formatAmazonFetchedAt(liveItem?.fetched_at) : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeImageUrl]);

  // Automatic in-stock alternatives via SearchItems when ES item is out of stock
  useEffect(() => {
    if (!isES || !activeIsOutOfStock) {
      setOosAlternatives([]);
      return;
    }

    const fromBundle = searchResults
      .filter((r) => r.in_stock && !r.is_out_of_stock && r.asin !== activeAsin)
      .slice(0, 3);
    if (fromBundle.length > 0) {
      setOosAlternatives(fromBundle);
      return;
    }

    let cancelled = false;
    setLoadingOos(true);
    fetchAmazonSearch(product.queryES, "ES", 4)
      .then((res) => {
        if (cancelled) return;
        const alts = (res.results || [])
          .filter((r) => r.in_stock && !r.is_out_of_stock && r.asin !== activeAsin)
          .slice(0, 3);
        setOosAlternatives(alts);
      })
      .finally(() => {
        if (!cancelled) setLoadingOos(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isES, activeIsOutOfStock, activeAsin, product.queryES, searchResults]);

  async function handleLoadVariations() {
    if (!isES || !activeAsin || loadingVariations || variationsChecked) return;
    setLoadingVariations(true);
    try {
      const res = await fetchAmazonVariations(activeAsin, "ES");
      setVariations(res.variations || []);
    } finally {
      setVariationsChecked(true);
      setLoadingVariations(false);
    }
  }

  return (
    <div className="rounded-[1.75rem] border border-[#100d0c]/14 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl sm:p-8">
      <div className="grid gap-6 border-b border-[#100d0c]/10 pb-6 md:grid-cols-12 md:items-start">
        {/* Live HD Amazon Product Image in clean white frame (ES live only) */}
        {isES && activeImageUrl && !imgFailed && (
          <div className="flex items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-4 shadow-xs md:col-span-3">
            <a
              href={activeDirectUrlES || undefined}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="block"
              aria-label={`Ver imagen de ${product.name} en Amazon España`}
            >
              <img
                src={activeImageUrl}
                alt={selectedVariation?.title || liveItem?.title || product.name}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="mx-auto max-h-44 w-auto object-contain transition-transform duration-300 hover:scale-105"
              />
            </a>
          </div>
        )}

        <div
          className={`space-y-3 ${
            isES && activeImageUrl && !imgFailed ? "md:col-span-9" : "md:col-span-12"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-[#100d0c] px-2.5 font-mono text-xs font-bold text-[#ece0d8]">
                  #{index + 1}
                </span>
                {product.badge && (
                  <span className="rounded-full bg-[#c8101a]/12 px-3 py-0.5 font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                    {product.badge}
                  </span>
                )}
                {hasLivePricing && activeInStock && !activeIsOutOfStock && (
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
                {hasLivePricing && activeSavingsPct && activeSavingsPct > 0 ? (
                  <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-[11px] font-black text-white">
                    -{activeSavingsPct}%
                  </span>
                ) : null}
              </div>

              <h3 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                {product.name}
              </h3>
              <p className="text-sm font-bold text-[#7a4a00]">Ideal para: {product.bestFor}</p>
            </div>

            {/* Live EUR Price Block (Strict Hybrid Mode: ONLY in ES when live price_display exists) */}
            <div className="flex flex-col items-start gap-2 sm:items-end">
              {hasLivePricing ? (
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
                    {activePriceDisplay}
                  </span>
                  {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                    <span className="font-mono text-sm font-semibold text-[#100d0c]/45 line-through">
                      {activeListPriceDisplay}
                    </span>
                  )}
                </div>
              ) : loadingLive && isES ? (
                <span className="inline-block h-6 w-28 animate-pulse rounded-full bg-[#ece0d8]" />
              ) : null}

              <AmazonButton
                queryES={product.queryES}
                queryUS={product.queryUS}
                asinES={activeAsin || product.asinES}
                asinUS={product.asinUS}
                directUrlES={activeDirectUrlES}
                regionOverride={region}
              />
            </div>
          </div>

          {/* Interactive GetVariations selector (when variations.length > 1 in ES) */}
          {isES && variations.length > 1 && (
            <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-3.5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/70">
                Opciones y acabados disponibles en Amazon España
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {variations.slice(0, 8).map((v) => {
                  const isSelected =
                    selectedVariationAsin === v.asin ||
                    (!selectedVariationAsin && activeAsin === v.asin);
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVariationAsin(v.asin)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                        isSelected
                          ? "border-[#c8101a] bg-[#100d0c] text-white"
                          : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                      }`}
                    >
                      <span className="max-w-[140px] truncate">{v.label}</span>
                      {v.price_display && (
                        <span
                          className={`font-mono text-[11px] ${
                            isSelected ? "text-[#ece0d8]" : "text-[#0a2a9c]"
                          }`}
                        >
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Optional lazy trigger for variations if we have a live ES ASIN and haven't checked yet */}
          {isES && activeAsin && !variationsChecked && variations.length === 0 && (
            <div>
              <button
                type="button"
                onClick={handleLoadVariations}
                disabled={loadingVariations}
                className="font-mono text-xs font-bold text-[#0a2a9c] underline underline-offset-4 hover:text-[#c8101a] disabled:opacity-50"
              >
                {loadingVariations
                  ? "Cargando colores y tamaños..."
                  : "Ver otros colores / tamaños en Amazon.es"}
              </button>
            </div>
          )}

          {/* Out-of-stock amber alert + automatic in-stock SearchItems alternatives */}
          {isES && activeIsOutOfStock && (
            <div className="rounded-2xl border border-amber-500/40 bg-amber-50 p-4">
              <p className="font-mono text-xs font-black uppercase tracking-wider text-amber-900">
                ⚠ Temporalmente sin stock en Amazon España
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-950/85">
                Esta variante figura agotada en este momento. Puedes comprobar disponibilidad en
                Amazon o revisar estas alternativas en stock ahora mismo:
              </p>

              {loadingOos && (
                <p className="mt-2 font-mono text-xs text-amber-900/70">
                  Buscando alternativas disponibles en stock...
                </p>
              )}

              {oosAlternatives.length > 0 && (
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {oosAlternatives.map((alt) => (
                    <a
                      key={alt.asin}
                      href={alt.detail_page_url || "#"}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-amber-900/15 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                    >
                      {(alt.image_medium_url || alt.image_large_url) && (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                          <img
                            src={(alt.image_medium_url || alt.image_large_url)!}
                            alt={alt.title || "Alternativa en stock"}
                            loading="lazy"
                            className="max-h-10 w-auto object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-xs font-bold text-[#100d0c]">
                          {alt.title || product.name}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                          {alt.price_display && (
                            <span className="font-black text-[#100d0c]">{alt.price_display}</span>
                          )}
                          <span className="font-bold text-emerald-700">✓ En stock</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="rounded-xl border border-[#100d0c]/12 bg-[#f6eee9] px-3 py-1.5 font-mono text-xs font-bold text-[#100d0c]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <p className="mt-5 text-[16px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/15 bg-emerald-50/70 p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro) => (
              <li key={pro} className="flex items-start gap-2">
                <span className="font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-rose-900/15 bg-rose-50/60 p-4">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-rose-900">
            Aspectos a mejorar
          </p>
          <ul className="mt-2.5 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con) => (
              <li key={con} className="flex items-start gap-2">
                <span className="font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <span className="text-xs font-semibold text-[#100d0c]/60">
          {hasLivePricing && fetchedLabel
            ? `Precio y disponibilidad en Amazon.es actualizados el ${fetchedLabel} (pueden variar).`
            : "Disponibilidad verificada en Amazon España y Amazon USA/Latam."}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={activeAsin || product.asinES}
          asinUS={product.asinUS}
          directUrlES={activeDirectUrlES}
          regionOverride={region}
          compact
          label={hasLivePricing ? `Ver oferta (${activePriceDisplay})` : "Consultar oferta actual"}
        />
      </div>
    </div>
  );
}
