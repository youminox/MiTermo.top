import { AMAZON_TAG_ES, AMAZON_TAG_US, type AmazonRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonRegion;
  partnerTag?: string;
}

export interface AmazonBundleResponse {
  ok: boolean;
  live: boolean;
  country: AmazonRegion;
  partner_tag: string;
  reason?: string;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonVariation[];
}

export interface AmazonSearchResponse {
  ok: boolean;
  live: boolean;
  country: AmazonRegion;
  results: AmazonLiveItem[];
  reason?: string;
}

export interface AmazonVariationsResponse {
  ok: boolean;
  live: boolean;
  country: AmazonRegion;
  asin: string;
  dimensions: string[];
  variations: AmazonVariation[];
  reason?: string;
}

const CLIENT_CACHE_TTL_MS = 10 * 60 * 1000;
const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_QUERIES_PER_BUNDLE = 6;
const MAX_ASINS_PER_BUNDLE = 10;

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const bundleCache = new Map<string, CacheEntry<AmazonBundleResponse>>();
const inflightBundle = new Map<string, Promise<AmazonBundleResponse>>();
const searchCache = new Map<string, CacheEntry<AmazonSearchResponse>>();
const inflightSearch = new Map<string, Promise<AmazonSearchResponse>>();
const variationsCache = new Map<string, CacheEntry<AmazonVariationsResponse>>();
const inflightVariations = new Map<string, Promise<AmazonVariationsResponse>>();

function emptyBundle(country: AmazonRegion, reason?: string): AmazonBundleResponse {
  return {
    ok: true,
    live: false,
    country,
    partner_tag: country === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US,
    reason,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  if (arr.length === 0) return [];
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function postSingleBundleChunk(payload: {
  country: AmazonRegion;
  partner_tag: string;
  asins: string[];
  search_queries: string[];
  variation_asin?: string;
}): Promise<AmazonBundleResponse> {
  const key = JSON.stringify(payload);
  const now = Date.now();
  const cached = bundleCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }
  const existing = inflightBundle.get(key);
  if (existing) {
    return existing;
  }

  const reqPromise = (async (): Promise<AmazonBundleResponse> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bundle",
          country: payload.country,
          partner_tag: payload.partner_tag,
          asins: payload.asins,
          search_queries: payload.search_queries,
          variation_asin: payload.variation_asin || undefined,
        }),
      });
      if (!res.ok) {
        return emptyBundle(payload.country, `http_${res.status}`);
      }
      const data = (await res.json()) as Partial<AmazonBundleResponse>;
      const normalized: AmazonBundleResponse = {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        country: payload.country,
        partner_tag: data?.partner_tag || payload.partner_tag,
        reason: data?.reason,
        items: (data?.items && typeof data.items === "object" ? data.items : {}) as Record<
          string,
          AmazonLiveItem
        >,
        searches: (data?.searches && typeof data.searches === "object"
          ? data.searches
          : {}) as Record<string, AmazonLiveItem[]>,
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
      };
      bundleCache.set(key, { value: normalized, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
      return normalized;
    } catch {
      return emptyBundle(payload.country, "network_error");
    } finally {
      inflightBundle.delete(key);
    }
  })();

  inflightBundle.set(key, reqPromise);
  return reqPromise;
}

/**
 * Deduplicated, chunked client for Amazon Creators API ES (`amazon-products` Edge Function).
 * Enforces Strict Hybrid Mode: only queries live pricing/stock when `country === "ES"`.
 */
export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResponse> {
  const country: AmazonRegion = req.country === "US" ? "US" : "ES";
  if (country !== "ES") {
    return emptyBundle("US", "us_static_hybrid_mode");
  }

  const partnerTag = req.partnerTag || AMAZON_TAG_ES;
  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );
  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );
  const cleanVarAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : undefined;

  if (cleanAsins.length === 0 && cleanQueries.length === 0 && !cleanVarAsin) {
    return emptyBundle("ES", "empty_request");
  }

  const asinChunks = chunkArray(cleanAsins, MAX_ASINS_PER_BUNDLE);
  const queryChunks = chunkArray(cleanQueries, MAX_QUERIES_PER_BUNDLE);
  const chunkCount = Math.max(asinChunks.length, queryChunks.length, 1);

  const tasks: Promise<AmazonBundleResponse>[] = [];
  for (let i = 0; i < chunkCount; i++) {
    tasks.push(
      postSingleBundleChunk({
        country: "ES",
        partner_tag: partnerTag,
        asins: asinChunks[i] || [],
        search_queries: queryChunks[i] || [],
        variation_asin: i === 0 ? cleanVarAsin : undefined,
      })
    );
  }

  const results = await Promise.all(tasks);
  const merged = emptyBundle("ES");
  for (const r of results) {
    Object.assign(merged.items, r.items);
    Object.assign(merged.searches, r.searches);
    if (r.variations.length > 0 && merged.variations.length === 0) {
      merged.variations = r.variations;
      merged.dimensions = r.dimensions;
    }
    if (r.live) merged.live = true;
    if (!merged.reason && r.reason) merged.reason = r.reason;
  }
  if (merged.live) merged.reason = undefined;
  return merged;
}

export async function fetchAmazonSearch(
  keywords: string,
  country: AmazonRegion = "ES",
  limit = 3
): Promise<AmazonSearchResponse> {
  const clean = keywords.trim();
  if (country !== "ES" || !clean) {
    return { ok: true, live: false, country, results: [] };
  }

  const key = `ES:${limit}:${clean.toLowerCase()}`;
  const now = Date.now();
  const cached = searchCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }
  const inflight = inflightSearch.get(key);
  if (inflight) return inflight;

  const p = (async (): Promise<AmazonSearchResponse> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "search",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          keywords: clean,
          limit: Math.min(Math.max(limit, 1), 6),
        }),
      });
      if (!res.ok) {
        return { ok: false, live: false, country: "ES", results: [], reason: `http_${res.status}` };
      }
      const data = await res.json();
      const out: AmazonSearchResponse = {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        country: "ES",
        results: Array.isArray(data?.results) ? data.results : [],
        reason: data?.reason,
      };
      searchCache.set(key, { value: out, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
      return out;
    } catch {
      return { ok: false, live: false, country: "ES", results: [], reason: "network_error" };
    } finally {
      inflightSearch.delete(key);
    }
  })();

  inflightSearch.set(key, p);
  return p;
}

export async function fetchAmazonVariations(
  asin: string,
  country: AmazonRegion = "ES"
): Promise<AmazonVariationsResponse> {
  const clean = asin.trim().toUpperCase();
  if (country !== "ES" || !ASIN_RE.test(clean)) {
    return { ok: true, live: false, country, asin: clean, dimensions: [], variations: [] };
  }

  const key = `ES:${clean}`;
  const now = Date.now();
  const cached = variationsCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }
  const inflight = inflightVariations.get(key);
  if (inflight) return inflight;

  const p = (async (): Promise<AmazonVariationsResponse> => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "variations",
          country: "ES",
          partner_tag: AMAZON_TAG_ES,
          asin: clean,
        }),
      });
      if (!res.ok) {
        return {
          ok: false,
          live: false,
          country: "ES",
          asin: clean,
          dimensions: [],
          variations: [],
          reason: `http_${res.status}`,
        };
      }
      const data = await res.json();
      const out: AmazonVariationsResponse = {
        ok: Boolean(data?.ok),
        live: Boolean(data?.live),
        country: "ES",
        asin: clean,
        dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
        variations: Array.isArray(data?.variations) ? data.variations : [],
        reason: data?.reason,
      };
      variationsCache.set(key, { value: out, expiresAt: Date.now() + CLIENT_CACHE_TTL_MS });
      return out;
    } catch {
      return {
        ok: false,
        live: false,
        country: "ES",
        asin: clean,
        dimensions: [],
        variations: [],
        reason: "network_error",
      };
    } finally {
      inflightVariations.delete(key);
    }
  })();

  inflightVariations.set(key, p);
  return p;
}

export function pickBestLiveItem(
  items: AmazonLiveItem[] | undefined | null
): AmazonLiveItem | null {
  if (!Array.isArray(items) || items.length === 0) return null;
  const inStockWithPrice = items.find((i) => i.in_stock && !i.is_out_of_stock && i.price_display);
  if (inStockWithPrice) return inStockWithPrice;
  const withPrice = items.find((i) => i.price_display);
  if (withPrice) return withPrice;
  return items[0] || null;
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return null;
  }
}
